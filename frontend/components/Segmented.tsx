import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../theme/Theme';

type Props = { options: string[]; value: string; onChange: (v: string) => void };

export default function Segmented({ options, value, onChange }: Props) {
  const { colors, layout } = useTheme();
  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: colors.glass,
          borderRadius: layout.radius.xl,
          borderWidth: 1,
          borderColor: colors.hairline
        }
      ]}
    >
      {options.map((opt, i) => {
        const active = opt === value;
        return (
          <Pressable
            key={opt}
            onPress={() => onChange(opt)}
            style={({ pressed }) => [
              styles.item,
              {
                backgroundColor: active ? colors.surfaceElevated : 'transparent',
                borderRadius: layout.radius.lg,
                opacity: pressed ? 0.9 : 1,
                marginLeft: i === 0 ? 0 : 6
              }
            ]}
          >
            <Text style={{ color: active ? colors.textPrimary : colors.textSecondary, fontWeight: active ? '600' : '500' }}>
              {opt}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: 6 },
  item: { flex: 1, alignItems: 'center', paddingVertical: 10 }
});