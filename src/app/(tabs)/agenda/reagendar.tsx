import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import Header from "@/components/Header";
import { Brand } from "@/constants/theme";
import { getApiErrorMessage } from "@/service/api-error";
import { formatarDataHora } from "@/service/dates";
import {
  obterAgendamento,
  solicitarReagendamento,
} from "@/service/endpoints/agendamentos";
import type { Agendamento } from "@/types/dominio";

export default function ReagendarScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const agendamentoID = Number(id);

  const [agendamento, setAgendamento] = useState<Agendamento | null>(null);
  const [justificativa, setJustificativa] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;

    void (async () => {
      if (!Number.isFinite(agendamentoID)) {
        setErro("Ordem de serviço inválida.");
        setCarregando(false);
        return;
      }

      try {
        const dados = await obterAgendamento(agendamentoID);
        if (ativo) setAgendamento(dados);
      } catch (error) {
        if (ativo) {
          setErro(
            getApiErrorMessage(
              error,
              "Não foi possível carregar a ordem de serviço.",
            ),
          );
        }
      } finally {
        if (ativo) setCarregando(false);
      }
    })();

    return () => {
      ativo = false;
    };
  }, [agendamentoID]);

  async function enviarSolicitacao() {
    if (enviando) return;

    const texto = justificativa.trim();
    if (texto.length < 5) {
      setErro("Informe uma justificativa com pelo menos 5 caracteres.");
      return;
    }

    setErro(null);
    setEnviando(true);

    try {
      await solicitarReagendamento(agendamentoID, { justificativa: texto });
      Alert.alert(
        "Solicitação enviada",
        "O reagendamento foi enviado para análise. Você será avisado quando for confirmado.",
      );
      router.back();
    } catch (error) {
      setErro(
        getApiErrorMessage(
          error,
          "Não foi possível solicitar o reagendamento.",
        ),
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <View style={styles.screen}>
      <Header variant="back" />

      {carregando ? (
        <View style={styles.estado}>
          <ActivityIndicator color={Brand.azulPrincipal} size="large" />
          <Text style={styles.estadoTexto}>Carregando ordem de serviço...</Text>
        </View>
      ) : agendamento ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.titulo}>Reagendar OS #FIX-{agendamento.agendamentoID}</Text>

          <View style={styles.card}>
            <Text style={styles.cardTitulo}>{agendamento.nomeServico}</Text>
            <Text style={styles.cardTexto}>{agendamento.nomeCliente}</Text>
            <Text style={styles.cardTexto}>
              Data atual: {formatarDataHora(agendamento.dataAgendamento)}
            </Text>
            <Text style={styles.cardTexto}>
              Equipe: {agendamento.equipe?.nomeEquipe ?? "Sem equipe"}
            </Text>
            <Text style={styles.cardTexto}>
              Status: {agendamento.statusAgendamento?.nomeStatus ?? "Agendado"}
            </Text>
          </View>

          <Text style={styles.label}>Justificativa do reagendamento</Text>
          <TextInput
            style={styles.input}
            value={justificativa}
            onChangeText={(text) => {
              setJustificativa(text);
              if (erro) setErro(null);
            }}
            placeholder="Descreva o motivo do reagendamento..."
            placeholderTextColor={Brand.cinza}
            multiline
            maxLength={500}
            editable={!enviando}
            textAlignVertical="top"
          />

          {erro ? <Text style={styles.erroTexto}>{erro}</Text> : null}

          <Pressable
            style={[styles.botao, enviando && styles.botaoDesabilitado]}
            onPress={() => void enviarSolicitacao()}
            disabled={enviando}
          >
            {enviando ? (
              <ActivityIndicator color={Brand.white} size="small" />
            ) : (
              <Text style={styles.botaoTexto}>Solicitar reagendamento</Text>
            )}
          </Pressable>
        </ScrollView>
      ) : (
        <View style={styles.estado}>
          <Text style={styles.erroTexto}>
            {erro ?? "Ordem de serviço não encontrada."}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  content: {
    padding: 20,
    gap: 12,
    paddingBottom: 32,
  },
  estado: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  estadoTexto: {
    color: Brand.textoSecundario,
    fontSize: 15,
  },
  titulo: {
    color: Brand.azulEscuro,
    fontSize: 20,
    fontWeight: "800",
  },
  card: {
    padding: 16,
    gap: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
  },
  cardTitulo: {
    color: Brand.azulEscuro,
    fontSize: 17,
    fontWeight: "700",
  },
  cardTexto: {
    color: Brand.textoSecundario,
    fontSize: 14,
  },
  label: {
    marginTop: 8,
    color: Brand.azulPrincipal,
    fontSize: 14,
    fontWeight: "700",
  },
  input: {
    minHeight: 120,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    color: Brand.azulEscuro,
    fontSize: 15,
  },
  erroTexto: {
    color: Brand.atrasados,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  botao: {
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Brand.azulPrincipal,
    marginTop: 4,
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  botaoTexto: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
