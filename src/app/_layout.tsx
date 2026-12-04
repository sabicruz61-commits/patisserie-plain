import { Tabs } from 'expo-router';
import { Ionicons} from '@expo/vector-icons';


const icono = (nombre: any) => ({color}: any) => <Ionicons name={nombre} size={22} color={color}/>;

export default function Layout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#B8806C' }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: icono('home-outline'), tabBarStyle:{ display: 'none'} }} />
      <Tabs.Screen name="pasteles" options={{ title: 'Pasteles', tabBarIcon: icono('grid-outline') }} />
      <Tabs.Screen name="pedido" options={{ title: 'Pedir', tabBarIcon: icono('cart-outline') }} />
      <Tabs.Screen name="admin" options={{ title: 'Administrar', tabBarIcon: icono('settings-outline') }} />
    </Tabs>
  );
}