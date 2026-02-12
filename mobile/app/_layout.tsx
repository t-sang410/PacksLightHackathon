import FontAwesome from '@expo/vector-icons/FontAwesome';
import "../global.css";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { Anton_400Regular } from "@expo-google-fonts/anton";
import { Satisfy_400Regular } from "@expo-google-fonts/satisfy";
import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { RevenueCatProvider } from "../components/RevenueCatProvider";
import { ImageBackground, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [loaded, error] = useFonts({
        Anton_400Regular,
        Satisfy_400Regular,
        BebasNeue_400Regular,
        ...FontAwesome.font,
    });

    useEffect(() => {
        if (loaded || error) {
            SplashScreen.hideAsync();
        }
    }, [loaded, error]);

    if (!loaded && !error) {
        return null;
    }

    return (
        <RevenueCatProvider>
            <ImageBackground
                source={require("../assets/images/grainy-paper-texture.png")}
                style={{ flex: 1 }}
                resizeMode="repeat"
            >
                <Stack screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: 'transparent' }
                }}>
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen
                        name="pack-details/[id]"
                        options={{
                            presentation: 'modal',
                            headerShown: false
                        }}
                    />
                    <Stack.Screen name="+not-found" />
                </Stack>
            </ImageBackground>
        </RevenueCatProvider>
    );
}
