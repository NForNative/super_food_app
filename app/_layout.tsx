import {SplashScreen, Stack} from "expo-router";
import "./globals.css";
import {useFonts} from "expo-font";
import {useEffect} from "react";
import * as Sentry from '@sentry/react-native';
import useAuthStore from "@/store/auth.store";

Sentry.init({
    dsn: 'https://e308ba7d377beb079cdba6814abfa516@o4511524571054080.ingest.de.sentry.io/4511637905670224',

    // Adds more context data to events (IP address, cookies, user, etc.)
    // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
    sendDefaultPii: true,

    // Enable Logs
    enableLogs: true,

    // Configure Session Replay
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1,
    integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

    // uncomment the line below to enable Spotlight (https://spotlightjs.com)
    // spotlight: __DEV__,
});

export default Sentry.wrap(function RootLayout() {

    const {isLoading, fetchAuthenticatedUser} = useAuthStore();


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

    useEffect(() => {
        if (error) throw error;
        if (fontLoaded) SplashScreen.hideAsync();
    }, [fontLoaded, error]);

    useEffect(() => {
        fetchAuthenticatedUser()
    }, []);

    if (!fontLoaded) return null;

    return <Stack screenOptions={{headerShown: false}}/>;
});
