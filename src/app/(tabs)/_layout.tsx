 import { Tabs, useSegments } from "expo-router";

 import Footer from "@/components/Footer";
 import Header from "@/components/Header";

 export default function TabsLayout() {
   // Ex.: ['(tabs)', 'agenda'] na lista e ['(tabs)', 'agenda', '[id]'] no detalhe.
   const segments = useSegments() as string[];
   const isDetail =
     segments.includes("[id]") ||
     segments.includes("solicitarAgendamento");

   return (
     <Tabs
       tabBar={() => null}
       screenOptions={{
         header: () => <Header variant={isDetail ? "back" : "home"} />,
       }}
     >
       <Tabs.Screen name="agenda" />
       <Tabs.Screen name="equipe" />
       <Tabs.Screen name="local" />
       <Tabs.Screen name="solicitarAgendamento/[id]"/> 
     </Tabs>
  
    
   );
 }
