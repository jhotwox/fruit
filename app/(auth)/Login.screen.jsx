import { useEffect, useRef, useState } from "react"
import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated"
import { loginStyles } from "../../styles/common.style"
// Redux
// import { setUser } from "../slices/home.slice"
import { router } from "expo-router"
import { Button, useTheme } from "react-native-paper"
import { Background, Input } from "../../components"
import { useAuth } from "../../contexts/Auth.context"
import { useSnackBar } from "../../contexts/SnackBar.context"

// slice de toast para el futuro

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("OroJim11.")
  const [emailErr, setEmailErr] = useState("")
  const [passErr, setPassErr] = useState("")
  const [enable, setEnable] = useState(true)

  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  const theme = useTheme()
  const { login, isLoading, error, cleanError } = useAuth()
  const { showSnack } = useSnackBar()

  // #region Login
  const handlePress = async () => {
    const credentials = { email, password }
    await login(credentials).catch((err) =>
      console.log("[-] Login screen: ", err)
    )
  }

  useEffect(() => {
    const result = email.length > 0 && password.length > 5
    setEnable(result)
  }, [email, password])

  useEffect(() => {
    cleanError()
  }, [cleanError])

  const showSnackBar = () => {
    showSnack("Test", "info")
  }

  return (
    <>
      <Background background={theme.colors.inversePrimary} />

      <View style={loginStyles.mainContainer}>
        {
          // #region Ligths
        }

        {
          // #region Form
        }
        <View style={[loginStyles.container, loginStyles.containerLogin]}>
          <Animated.View
            entering={FadeInUp.duration(1000).springify()}
            style={loginStyles.titleContainer}
          >
            <Text style={loginStyles.title}>Fruti Casa</Text>
          </Animated.View>
          <View style={loginStyles.formContainer}>
            {
              // #region Inputs
            }
            <Animated.View
              entering={FadeInDown.delay(200).duration(1000).springify()}
              style={loginStyles.form}
            >
              <Input disabled style={{ opacity: 0 }} />
            </Animated.View>
            <Animated.View
              entering={FadeInDown.duration(1000).springify()}
              style={loginStyles.form}
            >
              <Input
                ref={emailRef}
                placeholder="Correo electrónico"
                value={email}
                onChangeText={(text) => {
                  setEmail(text)
                  if (emailErr !== "") setEmailErr("")
                }}
                leftIcon="email"
                error={emailErr}
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                maxLength={64}
                autoCapitalize="none"
                enterKeyHint="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
              />
            </Animated.View>
            <Animated.View
              entering={FadeInDown.delay(200).duration(1000).springify()}
              style={loginStyles.form}
            >
              <Input
                ref={passwordRef}
                placeholder="Contraseña"
                value={password}
                onChangeText={(text) => {
                  setPassword(text)
                  if (passErr !== "") setPassErr("")
                }}
                leftIcon="lock"
                isPassword
                error={passErr}
                textContentType="password"
                maxLength={64}
                enterKeyHint="done"
              />
            </Animated.View>
            <Animated.View
              entering={FadeInDown.delay(200).duration(1000).springify()}
              style={loginStyles.form}
            >
              <Input disabled style={{ opacity: 0 }} />
            </Animated.View>
            {
              // #region Buttons
            }
            <Animated.View
              entering={FadeInDown.delay(400).duration(1000).springify()}
              style={loginStyles.formButton}
            >
              <Button
                mode="contained"
                onPress={handlePress}
                width={Dimensions.get("window").width * 0.5}
                style={{ borderRadius: 50 }}
                labelStyle={{ fontSize: 18, fontWeight: "bold" }}
                disabled={!enable || isLoading}
                loading={isLoading}
              >
                Iniciar Sesión
              </Button>
            </Animated.View>
            <Animated.View
              entering={FadeInDown.delay(600).duration(1000).springify()}
              style={{ flexDirection: "row", justifyContent: "center" }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: theme.colors.background,
                }}
              >
                No tienes una cuenta?
              </Text>
              <TouchableOpacity
                onPress={() => router.replace("/(auth)/Register.screen")}
              >
                <Text
                  style={{
                    color: theme.colors.tertiary,
                    fontWeight: "bold",
                    fontSize: 16,
                  }}
                >
                  {" "}
                  Registrarse
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </View>
      </View>
    </>
  )
}

export default Login
