import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout(){
    return( 
        <SafeAreaProvider>
            <Stack>
        <Stack.Screen
                    name="login/index"
                    options={{
                        title: "login",
                        headerShown: false,
                    }}
                />
                </Stack>
        </SafeAreaProvider>
    )
}