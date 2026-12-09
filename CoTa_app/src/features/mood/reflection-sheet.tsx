import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';
import { FeatherIcon } from '@/components/icons';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  visible: boolean;
  /** Text already saved, so the user can edit it. */
  initialText: string;
  onCancel: () => void;
  onSave: (text: string) => void;
};

/** Bottom sheet opened by the feather button: "¿Quieres contar algo más?" */
export function ReflectionSheet({ visible, initialText, onCancel, onSave }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onCancel} statusBarTranslucent>
      {/* Mounted only while open, so the draft starts from the saved text every time. */}
      {visible && <SheetContent initialText={initialText} onCancel={onCancel} onSave={onSave} />}
    </Modal>
  );
}

function SheetContent({ initialText, onCancel, onSave }: Omit<Props, 'visible'>) {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = useState(initialText);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.backdrop, { backgroundColor: colors.backdrop }]}>
      {/* Tapping the dark area closes the sheet without saving. */}
      <Pressable style={styles.dismissArea} onPress={onCancel} accessibilityLabel="Cerrar" accessibilityRole="button" />
      <View
        accessibilityViewIsModal
        style={[styles.sheet, { backgroundColor: colors.sheet, paddingBottom: insets.bottom + 24 }]}>
        <View style={styles.titleRow}>
          <FeatherIcon color={colors.text} />
          <AppText variant="title" accessibilityRole="header" style={styles.title}>
            Reflexionar
          </AppText>
        </View>
        <AppText variant="label" muted importantForAccessibility="no" accessibilityElementsHidden>
          ¿Quieres contar algo más?
        </AppText>
        <TextInput
          autoFocus
          multiline
          value={draft}
          onChangeText={setDraft}
          maxLength={2000}
          placeholder="Escribe lo que quieras…"
          placeholderTextColor={colors.textMuted}
          accessibilityLabel="¿Quieres contar algo más?"
          textAlignVertical="top"
          style={[styles.input, { borderColor: colors.chipBorder, backgroundColor: colors.card, color: colors.text }]}
        />
        <View style={styles.actions}>
          <SecondaryButton label="Cancelar" onPress={onCancel} style={styles.action} />
          <PrimaryButton label="Guardar" onPress={() => onSave(draft.trim())} style={styles.action} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingTop: 22,
    paddingHorizontal: 24,
    gap: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontFamily: Fonts.title,
    fontSize: 20,
  },
  input: {
    minHeight: 130,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 2,
    fontFamily: Fonts.body,
    fontSize: 15,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  action: {
    flex: 1,
  },
});
