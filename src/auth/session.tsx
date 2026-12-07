import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";

import { toApiError } from "@/service/api-error";
import { login, loginComGoogle } from "@/service/endpoints/autenticacao";
import { setAuthToken, setUnauthorizedHandler } from "@/service/http";
import { limparNotificacoes } from "@/service/notificacoes";
import {
  clearSession,
  readSession,
  writeSession,
} from "@/service/session-storage";
import type { Funcionario, LoginRequest, TokenResponse } from "@/types/dominio";

export type SessionStatus = "restoring" | "authenticated" | "anonymous";

interface SessionContextValue {
  status: SessionStatus;
  usuario: Funcionario | null;
  entrar: (credenciais: LoginRequest) => Promise<Funcionario | null>;
  entrarComGoogle: () => Promise<Funcionario | null>;
  sair: () => Promise<void>;
  /** Atualiza os dados do usuário logado (após editar o perfil, por exemplo). */
  atualizarUsuario: (usuario: Funcionario) => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

/**
 * Client ID do tipo **Web** (Aplicativo da Web) do Google.
 * O Client ID do tipo Android NÃO vai no código: ele só precisa existir no mesmo
 * projeto do Google Cloud, com o package `com.dotfix.app` + SHA-1 do app.
 * Deve ser igual ao `Google__ClientId` configurado na API.
 */
const GOOGLE_WEB_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim();

export function SessionProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<SessionStatus>("restoring");
  const [usuario, setUsuario] = useState<Funcionario | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (!GOOGLE_WEB_CLIENT_ID) {
      if (__DEV__) {
        console.warn(
          "EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID não definido: o login com Google não funcionará.",
        );
      }
      return;
    }

    GoogleSignin.configure({
      webClientId: GOOGLE_WEB_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);

  const aplicarSessao = useCallback(async (sessao: TokenResponse) => {
    try {
      await writeSession({ token: sessao.token, usuario: sessao.usuario });
    } catch (error) {
      // Falha de storage não deve impedir o uso da sessão em memória.
      if (__DEV__) {
        console.warn("Não foi possível persistir a sessão:", error);
      }
    }

    setAuthToken(sessao.token);
    setToken(sessao.token);
    setUsuario(sessao.usuario);
    setStatus("authenticated");
  }, []);

  const sair = useCallback(async () => {
    setAuthToken(null);
    setToken(null);
    setUsuario(null);
    setStatus("anonymous");
    await Promise.all([
      clearSession().catch(() => undefined),
      limparNotificacoes().catch(() => undefined),
    ]);

    try {
      await GoogleSignin.signOut();
    } catch {
      // Ignora caso o usuário tenha entrado com e-mail e senha tradicional
    }
  }, []);

  const entrar = useCallback(
    async (credenciais: LoginRequest): Promise<Funcionario | null> => {
      try {
        const sessao = await login(credenciais);
        await aplicarSessao(sessao);
        return sessao.usuario;
      } catch (error) {
        throw toApiError(error);
      }
    },
    [aplicarSessao],
  );

  const entrarComGoogle = useCallback(async (): Promise<Funcionario | null> => {
    try {
      if (!GOOGLE_WEB_CLIENT_ID) {
        throw new Error(
          "Login com Google não configurado. Defina EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID.",
        );
      }

      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();

      if (response.type !== "success" || !response.data.idToken) {
        return null;
      }

      const sessao = await loginComGoogle(response.data.idToken);
      await aplicarSessao(sessao);
      return sessao.usuario;
    } catch (error: unknown) {
      const googleError = error as { code?: string; message?: string };

      if (
        googleError?.code === statusCodes.SIGN_IN_CANCELLED ||
        googleError?.code === statusCodes.IN_PROGRESS
      ) {
        return null;
      }

      if (googleError?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        throw new Error("Google Play Services indisponível neste dispositivo.");
      }

      // Códigos numéricos vêm do SDK nativo do Google (ex.: 10 = DEVELOPER_ERROR).
      if (googleError?.code && /^\d+$/.test(googleError.code)) {
        if (__DEV__) {
          console.error(
            "[GoogleSignIn] falha:",
            googleError.code,
            googleError.message,
          );
        }

        throw new Error(
          `Falha no login Google (código ${googleError.code}): ${
            googleError.message ?? "erro desconhecido"
          }`,
        );
      }

      throw toApiError(error);
    }
  }, [aplicarSessao]);

  const atualizarUsuario = useCallback(
    async (novoUsuario: Funcionario) => {
      setUsuario(novoUsuario);

      if (!token) return;

      try {
        await writeSession({ token, usuario: novoUsuario });
      } catch (error) {
        if (__DEV__) {
          console.warn("Não foi possível atualizar a sessão:", error);
        }
      }
    },
    [token],
  );

  useEffect(() => {
    setUnauthorizedHandler(() => {
      void sair();
    });
    return () => setUnauthorizedHandler(null);
  }, [sair]);

  useEffect(() => {
    let active = true;

    void (async () => {
      const stored = await readSession();
      if (!active) return;

      if (!stored) {
        setStatus("anonymous");
        return;
      }

      setAuthToken(stored.token);
      setToken(stored.token);
      setUsuario(stored.usuario);
      setStatus("authenticated");
    })();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      status,
      usuario,
      entrar,
      entrarComGoogle,
      sair,
      atualizarUsuario,
    }),
    [status, usuario, entrar, entrarComGoogle, sair, atualizarUsuario],
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error("useSession deve ser usado dentro de SessionProvider.");
  }

  return context;
}