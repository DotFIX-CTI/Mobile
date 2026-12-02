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

import Cardusuario from "@/components/cardusuario";
import { useSession } from "@/auth/session";
import { Brand } from "@/constants/theme";
import { resolveAssetUrl } from "@/service/assets";
import { getApiErrorMessage } from "@/service/api-error";
import { obterEquipe } from "@/service/endpoints/equipes";
import type { Equipe, FuncionarioResumo } from "@/types/dominio";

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

  const nomeEquipe = equipe?.nomeEquipe ?? usuario?.equipe?.nomeEquipe ?? "Minha equipe";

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
    paddingVertical: 24,
    paddingHorizontal: 20,
    gap: 4,
  },

  dadosEquipe: {
    width: 335,
    minHeight: 175,
    paddingVertical: 18,
    borderRadius: 10,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 0.36,
    borderColor: "rgba(13, 38, 63, 0.25)",
    marginBottom: 21,
    marginTop: 60
  },

  inicialEquipe: {
    backgroundColor: "#003D9B",
    width: 72,
    height: 72,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 7,
  },

  textoInicialEquipe: {
    fontWeight: "600",
    fontSize: 29,
    color: "#FFFFFF",
  },

  textoDaEquipe: {
    fontSize: 17,
    fontWeight: "600",
    color: "rgba(13, 38, 63, 1)",
    marginBottom: 7,
  },

  localizacao: {
    flexDirection: "row",
    alignItems: "center",
    maxWidth: 300,
    gap: 4,
  },

  iconeLocalizacao: {
    width: 14,
    height: 14,
  },

  textoLocalizacao: {
    fontSize: 10,
    color: "rgba(13, 38, 63, 1)",
    opacity: 0.75,
    textAlign: "center",
  },

  statusEquipe: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: Brand.azulClaro,
    color: Brand.azulPrincipal,
    fontSize: 11,
    fontWeight: "700",
  },

  carregando: {
    marginVertical: 16,
  },

  erroTexto: {
    maxWidth: 320,
    marginBottom: 16,
    color: Brand.atrasados,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  botaoSair: {
    width: 306,
    height: 39,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#DF2040",
    flexDirection: "row",
    marginTop: 30,
  },

  imagemBotaoSair: {
    height: 17,
    width: 17,
    marginRight: 7,
  },

  textoBotaoSair: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
});
