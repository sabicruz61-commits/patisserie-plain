import { Tabs } from 'expo-router';

export default function Layout() {
  return(
    <Tabs>
      <Tabs.Screen name="index" options={{ title:'Inicio'}}/>
      <Tabs.Screen name="pasteles" options={{ title:'Pasteles'}}/>
      <Tabs.Screen name="pedido" options={{ title:'Pedir'}}/>
      <Tabs.Screen name="admin" options={{ title:'Administrar'}}/>
    </Tabs>
  );
}