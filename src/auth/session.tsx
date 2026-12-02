import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

import { toApiError } from "@/service/api-error";
import { login } from "@/service/endpoints/autenticacao";
import { setAuthToken, setUnauthorizedHandler } from "@/service/http";
import {
  clearSession,
  readSession,
  writeSession,
} from "@/service/session-storage";
import type { Funcionario, LoginRequest } from "@/types/dominio";

export type SessionStatus = "restoring" | "authenticated" | "anonymous";

interface SessionContextValue {
  status: SessionStatus;
  usuario: Funcionario | null;
  entrar: (credenciais: LoginRequest) => Promise<void>;
  sair: () => Promise<void>;
  /** Atualiza os dados do usuário logado (após editar o perfil, por exemplo). */
  atualizarUsuario: (usuario: Funcionario) => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<SessionStatus>("restoring");
  const [usuario, setUsuario] = useState<Funcionario | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const sair = useCallback(async () => {
    setAuthToken(null);
    setToken(null);
    setUsuario(null);
    setStatus("anonymous");
    await clearSession().catch(() => undefined);
  }, []);

  const entrar = useCallback(async (credenciais: LoginRequest) => {
    try {
      const sessao = await login(credenciais);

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
    } catch (error) {
      throw toApiError(error);
    }
  }, []);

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
    () => ({ status, usuario, entrar, sair, atualizarUsuario }),
    [status, usuario, entrar, sair, atualizarUsuario],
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
