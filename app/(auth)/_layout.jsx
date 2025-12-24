import { Stack } from "expo-router"

const Auth = () => (
  <Stack
    screenOptions={{ headerShown: false }}
    initialRouteName="Login.screen"
  />
)

export default Auth
