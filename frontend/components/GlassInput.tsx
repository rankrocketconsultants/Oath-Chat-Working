import React from 'react';
import { View, TextInput, StyleSheet, Pressable, Platform } from 'react-native';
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
    <View
      style={[
        styles.wrap,
        {
          backgroundColor: colors.glass,
          borderColor: colors.hairline,
          borderRadius: layout.radius.xl
        }
      ]}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
        style={[styles.input, { color: colors.textPrimary }]}
      />
      <Pressable
        onPress={onMicPress}
        style={({ pressed }) => [
          styles.mic,
          {
            backgroundColor: pressed ? colors.accentPressed : colors.accent,
            borderRadius: layout.radius.pill,
            shadowColor: Platform.OS === 'ios' ? 'black' : undefined,
            shadowOpacity: Platform.OS === 'ios' ? 0.12 : 0,
            shadowRadius: Platform.OS === 'ios' ? 6 : 0,
            shadowOffset: Platform.OS === 'ios' ? { width: 0, height: 2 } : { width: 0, height: 0 },
            elevation: Platform.OS === 'android' ? 2 : 0
          }
        ]}
      >
        <Ionicons name="mic" size={16} color={colors.onAccent} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingLeft: 14,
    height: 52
  },
  input: { flex: 1, fontSize: 16 },
  mic: { marginRight: 6, paddingHorizontal: 12, paddingVertical: 9 }
});