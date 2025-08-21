import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../theme/Theme';
export default function SettingsScreen() {
  const { colors } = useTheme();
  return <View style={{ flex:1, backgroundColor: colors.bg, padding:16, paddingTop:24 }}>
    <Text style={{ color: colors.textPrimary, fontSize: 22, fontWeight:'700' }}>Settings</Text>
    <Text style={{ color: colors.textSecondary, marginTop: 8 }}>Cross-platform safe. Icons use Ionicons.</Text>
  </View>;
}