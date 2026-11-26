import { useRouter } from 'expo-router';
import { Bell, SquareArrowLeft } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand } from '@/constants/theme';

// Define os "formatos" do Header e quais dados ele recebe.
type HeaderProps = {
  variant?: 'home' | 'back'; // 'home' mostra o logo, 'back' mostra "Voltar"
  initials?: string;         // iniciais do usuário, ex.: "ER"
  onBackPress?: () => void;
  onNotificationsPress?: () => void;
  onProfilePress?: () => void;
};

export default function Header({
  variant = 'home',
  initials = 'ER',
  onBackPress,
  onNotificationsPress,
  onProfilePress,
}: HeaderProps) {
  const router = useRouter();

  // Tamanho das áreas ocupadas pelo sistema (barra de status, notch).
  const insets = useSafeAreaInsets();

  // Se ninguém passar onBackPress, o botão volta para a tela anterior.
  const handleBack = onBackPress ?? (() => router.back());

  return (
    // paddingTop = área do sistema, para o conteúdo não ficar sob o relógio.
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        {/* Lado esquerdo: depende da variante */}
        {variant === 'home' ? (
          <Text style={styles.logo}>.FIX</Text>
        ) : (
          <Pressable
            onPress={handleBack}
            style={({ pressed }) => [styles.backButton, pressed && { opacity: 0.6 }]}
            accessibilityRole="button"
            accessibilityLabel="Voltar">
            <SquareArrowLeft color={Brand.white} size={28} strokeWidth={2} />
            <Text style={styles.backText}>Voltar</Text>
          </Pressable>
        )}

        {/* Lado direito: igual nas duas variantes */}
        <View style={styles.actions}>
          <Pressable
            onPress={onNotificationsPress} 
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Notificações">
            <Bell color={Brand.white} size={28} strokeWidth={2} />
          </Pressable>

          <Pressable
            onPress={onProfilePress ?? (() => router.navigate('/(tabs)/equipe'))}
            style={({ pressed }) => [styles.avatar, pressed && { opacity: 0.6 }]}
            accessibilityRole="button"
            accessibilityLabel="Perfil">
            <Text style={styles.avatarText}>{initials}</Text>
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
    paddingHorizontal: 16,
    flexDirection: 'row',            // itens lado a lado
    alignItems: 'center',            // centraliza na vertical
    justifyContent: 'space-between', // um item em cada ponta
  },
  logo: {
    color: Brand.white,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backText: {
    color: Brand.white,
    fontSize: 20,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 40,
    height: 40,
    borderWidth: 2,
    borderColor: Brand.white,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: '700',
  },
});