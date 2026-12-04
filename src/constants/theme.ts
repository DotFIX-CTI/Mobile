import { Platform, type TextStyle, type ViewStyle } from "react-native";

/**
 * Paleta base do tema (claro/escuro).
 * Mantida para os componentes que seguem o esquema de cores do sistema.
 */
export const Colors = {
  light: {
    text: "#000000",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    textSecondary: "#60646C",
  },
  dark: {
    text: "#ffffff",
    background: "#000000",
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
    textSecondary: "#B0B4BA",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

/**
 * Escala de espaçamento (múltiplos de 2) usada em paddings, margens e gaps.
 */
export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  "2xl": 14,
  "3xl": 16,
  "4xl": 20,
  "5xl": 24,
  "6xl": 32,
  "7xl": 36,
  "8xl": 48,
} as const;

/**
 * Arredondamentos padrão. Use `pill` para pílulas/chips totalmente arredondados.
 */
export const Radius = {
  xs: 5,
  sm: 7,
  md: 10,
  lg: 12,
  xl: 14,
  "2xl": 16,
  "3xl": 24,
  pill: 999,
} as const;

/**
 * Escala tipográfica. Os tamanhos cobrem os usados nas telas e componentes.
 */
export const FontSize = {
  xxs: 10,
  xs: 12,
  sm: 13,
  md: 14,
  base: 15,
  lg: 16,
  xl: 17,
  "2xl": 18,
  "3xl": 19,
  "4xl": 22,
  "5xl": 26,
  "6xl": 28,
  "7xl": 30,
  "8xl": 34,
} as const;

export const FontWeight = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
  black: "900",
} as const satisfies Record<string, TextStyle["fontWeight"]>;

/**
 * Cores da marca e superfícies do app.
 * Sempre que precisar de uma cor, prefira um destes valores em vez de hex solto.
 */
export const Brand = {
  azulPrincipal: "#003F97",
  azulEscuro: "#0D263F",
  background: "#F8F8FD",

  agendados: "#00B23B",
  anteriores: "#003F97",
  pendentes: "#B5A400",
  atrasados: "#DF2040",

  cinza: "#8A94A6",
  borda: "#D5D9E0",
  bordaForte: "rgba(13, 38, 63, 0.25)",
  bordaSuave: "rgba(13, 38, 63, 0.15)",

  white: "#FFFFFF",
  transparent: "transparent",
  overlay: "#FFFFFFEE",
  sombraAzul: "rgba(0, 63, 151, 0.1)",

  textoSecundario: "#4A5B70",
  textoSuave: "rgba(13, 38, 63, 0.75)",

  azulClaro: "#E6EBF5",
  azulTint: "#E8F1FD",
  fundoAzulado: "#EBF2FF",
  corDeFundo: "#EEF1F8",

  verdeClaro: "#E4F6EA",
  amareloClaro: "#F6F4E4",
  vermelhoClaro: "#FCE8EB",
  cinzaClaro: "#E6E8EC",
} as const;

/**
 * Sombras reutilizáveis (iOS/android) para cartões e barras flutuantes.
 */
export const Shadows = {
  card: {
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  soft: {
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  footer: {
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8,
  },
} as const satisfies Record<string, ViewStyle>;

/**
 * Medidas estruturais compartilhadas pelas telas.
 */
export const Layout = {
  maxContentWidth: 800,
  screenPadding: Spacing["4xl"],
  authPadding: 24,
  cardWidth: 335,
  inputWidth: 306,
  /** Altura mínima confortável para toque em inputs (mobile). */
  inputHeight: 48,
  /** Altura mínima confortável para toque em botões (mobile). */
  buttonHeight: 48,
} as const;
