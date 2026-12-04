import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useSession } from "@/auth/session";
import Cardusuario from "@/components/cardusuario";
import {
  Brand,
  FontSize,
  FontWeight,
  Layout,
  Radius,
  Spacing,
} from "@/constants/theme";
import { getApiErrorMessage } from "@/service/api-error";
import { resolveAssetUrl } from "@/service/assets";
import { obterEquipe } from "@/service/endpoints/equipes";
import type { Equipe, FuncionarioResumo } from "@/types/dominio";
import React from "react";

function iniciais(nome: string | null | undefined): string {
  if (!nome) return "ER";

  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

export default function EquipeScreen() {
  const { usuario, sair } = useSession();
  const [equipe, setEquipe] = useState<Equipe | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const equipeID = usuario?.equipeID ?? null;

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      void (async () => {
        if (equipeID == null) {
          setEquipe(null);
          setCarregando(false);
          return;
        }

        setCarregando(true);
        setErro(null);

        try {
          const dados = await obterEquipe(equipeID);
          if (ativo) setEquipe(dados);
        } catch (error) {
          if (ativo) {
            setErro(
              getApiErrorMessage(error, "Não foi possível carregar a equipe."),
            );
          }
        } finally {
          if (ativo) setCarregando(false);
        }
      })();

      return () => {
        ativo = false;
      };
    }, [equipeID]),
  );

  const membros: FuncionarioResumo[] =
    equipe?.funcionarios && equipe.funcionarios.length > 0
      ? equipe.funcionarios
      : usuario
        ? [
            {
              funcionarioID: usuario.funcionarioID,
              nome: usuario.nome,
              email: usuario.email,
              imgUrl: usuario.imgUrl,
              tipoFuncionario: usuario.tipoFuncionario,
            },
          ]
        : [];

  const nomeEquipe =
    equipe?.nomeEquipe ?? usuario?.equipe?.nomeEquipe ?? "Minha equipe";

  return (
    <ImageBackground
      style={estilos.main}
      source={require("@/assets/imgs/FundoMobile.png")}
    >
      <ScrollView
        contentContainerStyle={estilos.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={estilos.dadosEquipe}>
          <View style={estilos.inicialEquipe}>
            <Text style={estilos.textoInicialEquipe}>
              {iniciais(nomeEquipe)}
            </Text>
          </View>
          <Text style={estilos.textoDaEquipe}>{nomeEquipe}</Text>
          <View style={estilos.localizacao}>
            <Image
              style={estilos.iconeLocalizacao}
              source={require("@/assets/imgs/Mapa.png")}
            />
            <Text style={estilos.textoLocalizacao} numberOfLines={2}>
              {equipe?.enderecoAtual?.trim() || "Endereço não informado"}
            </Text>
          </View>
          {equipe?.statusEquipe?.nomeStatus ? (
            <Text style={estilos.statusEquipe}>
              {equipe.statusEquipe.nomeStatus}
            </Text>
          ) : null}
        </View>

        {carregando ? (
          <ActivityIndicator
            style={estilos.carregando}
            color={Brand.azulPrincipal}
            size="large"
          />
        ) : null}

        {erro ? <Text style={estilos.erroTexto}>{erro}</Text> : null}

        {membros.map((membro) => (
          <Cardusuario
            key={membro.funcionarioID}
            nome={membro.nome}
            email={membro.email}
            foto={resolveAssetUrl(membro.imgUrl)}
            editavel={membro.funcionarioID === usuario?.funcionarioID}
          />
        ))}

        {!carregando && membros.length === 0 ? (
          <Text style={estilos.erroTexto}>
            Nenhum funcionário vinculado a esta equipe.
          </Text>
        ) : null}

        <Pressable
          style={estilos.botaoSair}
          onPress={() => {
            void sair();
          }}
          accessibilityRole="button"
          accessibilityLabel="Sair do sistema"
        >
          <Image
            style={estilos.imagemBotaoSair}
            source={require("@/assets/imgs/iconeBotaoEntrar.png")}
          />
          <Text style={estilos.textoBotaoSair}>Sair do sistema</Text>
        </Pressable>
      </ScrollView>
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  main: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },

  scrollContent: {
    alignItems: "center",
    paddingVertical: Spacing["5xl"],
    paddingHorizontal: Spacing["4xl"],
    gap: Spacing.xs,
  },

  dadosEquipe: {
    width: Layout.cardWidth,
    minHeight: 175,
    paddingVertical: Spacing["3xl"],
    borderRadius: Radius.md,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Brand.white,
    borderWidth: 0.36,
    borderColor: Brand.bordaForte,
    marginBottom: Spacing["4xl"],
    marginTop: 60,
  },

  inicialEquipe: {
    backgroundColor: Brand.azulPrincipal,
    width: 72,
    height: 72,
    borderRadius: Radius.xl,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },

  textoInicialEquipe: {
    fontWeight: FontWeight.semibold,
    fontSize: FontSize["7xl"],
    color: Brand.white,
  },

  textoDaEquipe: {
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.semibold,
    color: Brand.azulEscuro,
    marginBottom: Spacing.sm,
  },

  localizacao: {
    flexDirection: "row",
    alignItems: "center",
    maxWidth: 300,
    gap: Spacing.xs,
  },

  iconeLocalizacao: {
    width: 14,
    height: 14,
  },

  textoLocalizacao: {
    fontSize: FontSize.xxs,
    color: Brand.azulEscuro,
    opacity: 0.75,
    textAlign: "center",
  },

  statusEquipe: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xxs,
    borderRadius: Radius.pill,
    backgroundColor: Brand.azulClaro,
    color: Brand.azulPrincipal,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
  },

  carregando: {
    marginVertical: Spacing["3xl"],
  },

  erroTexto: {
    maxWidth: 320,
    marginBottom: Spacing["3xl"],
    color: Brand.atrasados,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },

  botaoSair: {
    width: Layout.inputWidth,
    height: Layout.buttonHeight,
    borderRadius: Radius.md,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Brand.atrasados,
    flexDirection: "row",
    marginTop: 30,
  },

  imagemBotaoSair: {
    height: 20,
    width: 20,
    marginRight: Spacing.sm,
  },

  textoBotaoSair: {
    color: Brand.white,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semibold,
  },
});
