import type { LucideIcon } from 'lucide-react-native';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import ActionButton from '@/components/ActionButton';
import { Brand } from '@/constants/theme';

type ConfirmDialogProps = {
  visible: boolean;           // controla se o popup está aberto
  title: string;              // "Tem certeza que deseja concluir a OS?"
  cancelLabel: string;        // "Não"
  confirmLabel: string;       // "Sim, tenho certeza"
  CancelIcon: LucideIcon;
  ConfirmIcon: LucideIcon;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmDialog({
  visible,
  title,
  cancelLabel,
  confirmLabel,
  CancelIcon,
  ConfirmIcon,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Modal
      visible={visible}
      transparent              // deixa ver a tela por trás
      animationType="fade"
      onRequestClose={onCancel} // botão "voltar" do Android fecha o popup
    >
      {/* Fundo escurecido: tocar fora do popup também cancela */}
      <Pressable style={styles.backdrop} onPress={onCancel}>
        {/* Esse Pressable interno impede que tocar DENTRO do popup o feche */}
        <Pressable style={styles.dialog} onPress={() => {}}>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.actions}>
            <ActionButton
              label={cancelLabel}
              Icon={CancelIcon}
              variant="outline"
              onPress={onCancel}
            />
            <ActionButton
              label={confirmLabel}
              Icon={ConfirmIcon}
              variant="primary"
              onPress={onConfirm}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(13, 39, 64, 0.45)', 
  },
  dialog: {
    width: '100%',
    maxWidth: 420,
    gap: 24,
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
  },
  title: {
    color: Brand.azulEscuro,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
});