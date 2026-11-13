import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout(){
    return( 
        <SafeAreaProvider>
            <Stack>
        <Stack.Screen
                    name="index"
                    options={{
                        title: "login",
                        headerShown: false,
                    }}
                />
                <Stack.Screen
                    name="esqueciminhasenha/index"
                    options={{
                        title: "esqueciSenha",
                        headerShown: false,
                    }}
                />
                <Stack.Screen
                    name="codigorecuperarsenha/index"
                    options={{
                        title: "esqueciSenha",
                        headerShown: false,
                    }}
                />
                <Stack.Screen
                    name="mudarsenha/index"
                    options={{
                        title: "mudarsenha",
                        headerShown: false,
                    }}
                />
                </Stack>
        </SafeAreaProvider>
    )
}