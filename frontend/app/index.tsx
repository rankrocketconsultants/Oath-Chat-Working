// Redirect the root "/" to the tabs group so web previews always land correctly.
import { Redirect } from 'expo-router';
export default function Index() {
  return <Redirect href="/(tabs)" />;
}
