import { useRouter } from "expo-router";
import { Bell, SquareArrowLeft } from "lucide-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSession } from "@/auth/session";
import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";

type HeaderProps = {
  variant?: "home" | "back";
  initials?: string;
  onBackPress?: () => void;
  onNotificationsPress?: () => void;
  onProfilePress?: () => void;
};

function iniciais(nome: string | null | undefined): string {
  if (!nome) return "ER";

  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

export default function Header({
  variant = "home",
  initials,
  onBackPress,
  onNotificationsPress,
  onProfilePress,
}: HeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { usuario } = useSession();
  const handleBack = onBackPress ?? (() => router.back());
  const handleProfile =
    onProfilePress ?? (() => router.navigate("/(tabs)/perfil"));
  const handleNotifications =
    onNotificationsPress ??
    (() => router.navigate("/TelaNotificacao"));
  const avatar = initials ?? iniciais(usuario?.nome);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        {variant === "home" ? (
          <Text style={styles.logo}>.FIX</Text>
        ) : (
          <Pressable
            onPress={handleBack}
            style={({ pressed }) => [
              styles.backButton,
              pressed && { opacity: 0.6 },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <SquareArrowLeft color={Brand.white} size={28} strokeWidth={2} />
            <Text style={styles.backText}>Voltar</Text>
          </Pressable>
        )}

        <View style={styles.actions}>
          <Pressable
            onPress={handleNotifications}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Notificações"
          >
            <Bell color={Brand.white} size={28} strokeWidth={2} />
          </Pressable>

          <Pressable
            onPress={handleProfile}
            style={({ pressed }) => [
              styles.avatar,
              pressed && { opacity: 0.6 },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Perfil"
          >
            <Text style={styles.avatarText}>{avatar}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Brand.azulPrincipal,
  },
  content: {
    height: 56,
    paddingHorizontal: Spacing["3xl"],
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    color: Brand.white,
    fontSize: FontSize["8xl"],
    fontWeight: FontWeight.black,
    letterSpacing: -1,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  backText: {
    color: Brand.white,
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.bold,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing["2xl"],
  },
  avatar: {
    width: 40,
    height: 40,
    borderWidth: 2,
    borderColor: Brand.white,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: Brand.white,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
});
