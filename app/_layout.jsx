import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { useAuth } from "../contexts/Auth.context"
import { Providers } from "../layout/Providers.layout"

export default function App() {
  const { isLoggedIn } = useAuth()

  return (
    <Providers>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }} initialRouteName="(auth)">
          <Stack.Protected guard={!isLoggedIn} name="(auth)" />
          <Stack.Protected guard={isLoggedIn} name="(tabs)" />
        </Stack>
      </GestureHandlerRootView>
    </Providers>
  )
}
