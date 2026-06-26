import {SplashScreen, Stack} from "expo-router";
import "./globals.css";
import {useFonts} from "expo-font";
import {useEffect} from "react";

export default function RootLayout() {
  const [fontLoaded, error] = useFonts({
    "Roboto-Bold": require(`../assets/fonts/Roboto-Bold.ttf`),
    "Roboto-Regular": require(`../assets/fonts/Roboto-Regular.ttf`),
    "Roboto-Light": require(`../assets/fonts/Roboto-Light.ttf`),
    "Roboto-Medium": require(`../assets/fonts/Roboto-Medium.ttf`),
    "Roboto-SemiBold": require(`../assets/fonts/Roboto-SemiBold.ttf`),
    "Roboto-Thin": require(`../assets/fonts/Roboto-Thin.ttf`),
    "Nunito-Regular": require(`../assets/fonts/Nunito-Regular.ttf`),
    "Nunito-Medium": require(`../assets/fonts/Nunito-Medium.ttf`),
    "Nunito-Bold": require(`../assets/fonts/Nunito-Bold.ttf`),
    "Nunito-SemiBold": require(`../assets/fonts/Nunito-SemiBold.ttf`),
    "Nunito-Light": require(`../assets/fonts/Nunito-Light.ttf`),
  });

  useEffect(()=> {
  if (error) throw error;
  if (fontLoaded) SplashScreen.hideAsync();
  },[fontLoaded, error]);

  return <Stack screenOptions={{ headerShown: false }}/>;
}
