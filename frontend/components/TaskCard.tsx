import React from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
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
          backgroundColor: colors.surfaceElevated,
          borderColor: colors.hairline,
          borderRadius: layout.radius.xl,
          opacity: pressed ? 0.96 : 1,
          shadowColor: Platform.OS === 'ios' ? 'black' : undefined,
          shadowOpacity: Platform.OS === 'ios' ? 0.08 : 0,
          shadowRadius: Platform.OS === 'ios' ? 8 : 0,
          shadowOffset: Platform.OS === 'ios' ? { width: 0, height: 2 } : { width: 0, height: 0 },
          elevation: Platform.OS === 'android' ? 1 : 0
        },
        completed && { opacity: 0.7 }
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Ionicons
          name={completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={22}
          color={completed ? colors.accent : colors.textTertiary}
          style={{ marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.title,
              { color: colors.textPrimary, fontSize: type.h2 },
              completed && styles.strike
            ]}
            numberOfLines={2}
          >
            {title}
          </Text>
          {!!subtitle && (
            <Text style={[styles.sub, { color: colors.textTertiary }]} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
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
  title: { fontWeight: '600', lineHeight: 26 },
  sub: { marginTop: 4, fontSize: 14 },
  strike: { textDecorationLine: 'line-through' },
  pill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, marginLeft: 10 },
  pillText: { fontWeight: '700', fontSize: 12 }
});