import { Check, ChevronDown, X } from "lucide-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Layout,
  Radius,
  Spacing,
} from "@/constants/theme";

type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
};

/**
 * Select customizado (sem o Picker nativo) para manter o visual do app:
 * fundo branco e texto escuro tanto no campo quanto na lista de opções.
 */
export default function Select({
  value,
  options,
  onChange,
  placeholder = "Selecione...",
  disabled = false,
  loading = false,
  accessibilityLabel,
}: SelectProps) {
  const [aberto, setAberto] = useState(false);

  const selecionada = options.find((opcao) => opcao.value === value);

  function abrir() {
    if (disabled || loading) return;
    setAberto(true);
  }

  function fechar() {
    setAberto(false);
  }

  function selecionar(opcao: SelectOption) {
    onChange(opcao.value);
    setAberto(false);
  }

  return (
    <>
      <Pressable
        style={[estilos.campo, (disabled || loading) && estilos.campoDesabilitado]}
        onPress={abrir}
        disabled={disabled || loading}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ expanded: aberto, disabled: disabled || loading }}
      >
        {loading ? (
          <ActivityIndicator color={Brand.azulPrincipal} size="small" />
        ) : (
          <>
            <Text
              style={[estilos.texto, !selecionada && estilos.textoPlaceholder]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {selecionada?.label ?? placeholder}
            </Text>
            <ChevronDown color={Brand.azulPrincipal} size={18} strokeWidth={2.4} />
          </>
        )}
      </Pressable>

      <Modal
        visible={aberto}
        transparent
        animationType="fade"
        onRequestClose={fechar}
        statusBarTranslucent
      >
        <View style={estilos.modalContainer}>
          <Pressable
            style={estilos.backdrop}
            onPress={fechar}
            accessibilityRole="button"
            accessibilityLabel="Fechar seleção"
          />

          <View style={estilos.sheet}>
            <View style={estilos.sheetHeader}>
              <Text style={estilos.sheetTitulo}>
                {accessibilityLabel ?? "Selecione uma opção"}
              </Text>
              <Pressable
                onPress={fechar}
                hitSlop={Spacing.md}
                accessibilityRole="button"
                accessibilityLabel="Fechar"
              >
                <X color={Brand.azulEscuro} size={20} strokeWidth={2.2} />
              </Pressable>
            </View>

            <ScrollView
              style={estilos.lista}
              contentContainerStyle={estilos.listaConteudo}
              showsVerticalScrollIndicator={false}
            >
              {options.map((opcao) => {
                const ativa = opcao.value === value;

                return (
                  <Pressable
                    key={opcao.value}
                    style={[estilos.opcao, ativa && estilos.opcaoAtiva]}
                    onPress={() => selecionar(opcao)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: ativa }}
                  >
                    <Text
                      style={[estilos.opcaoTexto, ativa && estilos.opcaoTextoAtiva]}
                      numberOfLines={2}
                    >
                      {opcao.label}
                    </Text>
                    {ativa ? (
                      <Check color={Brand.azulPrincipal} size={18} strokeWidth={2.4} />
                    ) : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const estilos = StyleSheet.create({
  campo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.lg,
    width: "100%",
    height: Layout.inputHeight,
    borderWidth: 1,
    borderColor: Brand.bordaForte,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.xl,
    backgroundColor: Brand.white,
  },
  campoDesabilitado: {
    opacity: 0.65,
  },
  texto: {
    flex: 1,
    fontSize: FontSize.base,
    fontWeight: FontWeight.medium,
    color: "#000000",
  },
  textoPlaceholder: {
    color: Brand.cinza,
    fontWeight: FontWeight.regular,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  sheet: {
    width: "100%",
    maxHeight: "70%",
    backgroundColor: Brand.white,
    borderTopLeftRadius: Radius["3xl"],
    borderTopRightRadius: Radius["3xl"],
    paddingHorizontal: Spacing["4xl"],
    paddingTop: Spacing["4xl"],
    paddingBottom: Spacing["6xl"],
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  sheetTitulo: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: "#000000",
  },
  lista: {
    flexGrow: 0,
  },
  listaConteudo: {
    paddingBottom: Spacing.sm,
  },
  opcao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.lg,
    minHeight: 48,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: Radius.md,
    backgroundColor: Brand.white,
  },
  opcaoAtiva: {
    backgroundColor: Brand.azulTint,
  },
  opcaoTexto: {
    flex: 1,
    fontSize: FontSize.base,
    color: "#000000",
  },
  opcaoTextoAtiva: {
    fontWeight: FontWeight.semibold,
    color: Brand.azulPrincipal,
  },
});
