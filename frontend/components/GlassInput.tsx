import React from 'react';
import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../theme/Theme';

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
  onMicPress?: () => void;
};

export default function GlassInput({ value, onChangeText, placeholder, onSubmit, onMicPress }: Props) {
  const { colors, layout } = useTheme();
  return (
    <View style={[styles.wrap, { backgroundColor: colors.glass, borderColor: colors.hairline, borderRadius: layout.radius.xl }]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
        style={[styles.input, { color: colors.textPrimary }]}
      />
      <Pressable onPress={onMicPress} style={({ pressed }) => [
        styles.mic,
        { backgroundColor: pressed ? colors.accentPressed : colors.accent, borderRadius: layout.radius.pill }
      ]}>
        <Ionicons name="mic" size={16} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, paddingLeft: 14, height: 48 },
  input: { flex: 1, fontSize: 16 },
  mic: { marginRight: 6, paddingHorizontal: 10, paddingVertical: 8 }
});