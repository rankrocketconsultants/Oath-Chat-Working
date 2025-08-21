import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../theme/Theme';

type Props = {
  title: string;
  subtitle?: string;
  timeLabel?: string;
  completed?: boolean;
  onToggle?: () => void;
  onLongPress?: () => void;
};

export default function TaskCard({ title, subtitle, timeLabel, completed, onToggle, onLongPress }: Props) {
  const { colors, layout, type } = useTheme();
  return (
    <Pressable
      onPress={onToggle}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.hairline,
          borderRadius: layout.radius.xl,
          opacity: pressed ? 0.95 : 1
        }
      ]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Ionicons
          name={completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={22}
          color={completed ? colors.accent : colors.textTertiary}
        />
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: colors.textPrimary, fontSize: type.h2 }, completed && styles.strike]}>{title}</Text>
          {!!subtitle && <Text style={[styles.sub, { color: colors.textTertiary }]}>{subtitle}</Text>}
        </View>
        {!!timeLabel && (
          <View style={[styles.pill, { backgroundColor: colors.pillBg }]}>
            <Text style={[styles.pillText, { color: colors.accent }]}>{timeLabel}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderWidth: 1 },
  title: { fontWeight: '600' },
  sub: { marginTop: 4, fontSize: 14 },
  strike: { textDecorationLine: 'line-through', opacity: 0.7 },
  pill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  pillText: { fontWeight: '700', fontSize: 12 }
});