import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../theme/Theme';

function Card({ children }: { children: React.ReactNode }){
  const { colors } = useTheme();
  return <View style={{ backgroundColor: colors.surface, borderColor: colors.hairline, borderWidth: 1, borderRadius: 18, padding: 16, marginBottom: 12 }}>{children}</View>;
}

export default function SettingsScreen(){
  const { colors } = useTheme();
  return (
    <View style={{ flex:1, backgroundColor: colors.bg, padding:16, paddingTop:24 }}>
      <Text style={{ color: colors.textPrimary, fontSize:22, fontWeight:'700', marginBottom:8 }}>Settings</Text>

      <Card>
        <Text style={{ color: colors.textPrimary, fontWeight:'600' }}>Theme</Text>
        <Text style={{ color: colors.textSecondary, marginTop:4 }}>Uses your system appearance (Light/Dark).</Text>
      </Card>

      <Card>
        <Text style={{ color: colors.textPrimary, fontWeight:'600' }}>Notifications</Text>
        <Text style={{ color: colors.textSecondary, marginTop:4 }}>Coming soon.</Text>
      </Card>

      <Card>
        <Text style={{ color: colors.textPrimary, fontWeight:'600' }}>About</Text>
        <Text style={{ color: colors.textSecondary, marginTop:4 }}>Oath · Emerald design language · Ionicons only · Tokens for all colors.</Text>
      </Card>
    </View>
  );
}
