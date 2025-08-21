import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, View, Text, StyleSheet, Platform } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '../theme/Theme';

type Props = { visible: boolean; onClose: () => void; onNavigate: (route: string) => void; };

export default function SideMenu({ visible, onClose, onNavigate }: Props) {
  const { colors, layout } = useTheme();
  const tx = useRef(new Animated.Value(-300)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(tx, { toValue: 0, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 160, useNativeDriver: true })
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(tx, { toValue: -300, duration: 200, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 160, useNativeDriver: true })
      ]).start();
    }
  }, [visible]);

  if (!visible && fade.__getValue() === 0) return null;

  const Item = ({ icon, label, route }: { icon: any; label: string; route: string }) => (
    <Pressable onPress={() => { onNavigate(route); }} style={({ pressed }) => [{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, opacity: pressed ? 0.8 : 1 }]}>
      <Ionicons name={icon} size={20} color={colors.textPrimary} style={{ width: 26 }} />
      <Text style={{ color: colors.textPrimary, fontWeight: '600', marginLeft: 8 }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[styles.backdrop,{ backgroundColor: colors.backdrop, opacity: fade }]}
        pointerEvents={visible ? 'auto' : 'none'}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>

      <Animated.View
        style={[
          styles.panel,
          {
            transform: [{ translateX: tx }],
            backgroundColor: colors.surface,
            borderRightColor: colors.hairline,
            borderRightWidth: 1,
            paddingTop: 18,
            shadowColor: colors.textPrimary,
            shadowOpacity: Platform.OS === 'ios' ? 0.08 : 0,
            shadowRadius: Platform.OS === 'ios' ? 8 : 0,
            shadowOffset: Platform.OS === 'ios' ? { width: 0, height: 2 } : { width: 0, height: 0 },
            elevation: Platform.OS === 'android' ? 2 : 0
          }
        ]}
      >
        <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
          <Text style={{ color: colors.textSecondary, fontWeight: '700', marginBottom: 8 }}>Oath</Text>
        </View>
        <View style={{ paddingHorizontal: 16 }}>
          <Item icon="list" label="Tasks" route="/(tabs)" />
          <Item icon="calendar" label="Calendar" route="/(tabs)/calendar" />
          <Item icon="alarm" label="Reminders" route="/(tabs)/reminders" />
          <Item icon="settings" label="Settings" route="/(tabs)/settings" />
        </View>
      </Animated.View>
    </View>
  );
}
const styles = StyleSheet.create({ backdrop: { ...StyleSheet.absoluteFillObject }, panel: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 280 } });