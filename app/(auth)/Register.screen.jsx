import { router } from "expo-router"
import { useEffect, useRef, useState } from "react"
import { Dimensions, Text, TouchableOpacity, View } from "react-native"
import { Button, useTheme } from "react-native-paper"
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated"
import { Background, Input } from "../../components"
import { useAuth } from "../../contexts/Auth.context"
import { useSnackBar } from "../../contexts/SnackBar.context"
import { loginStyles } from "../../styles/common.style"

const Register = () => {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [emailErr, setEmailErr] = useState("")
  const [nameErr, setNameErr] = useState("")
  const [passErr, setPassErr] = useState("")
  const [confirmPassErr, setConfirmPassErr] = useState("")
  const [enable, setEnable] = useState(true)

  const emailRef = useRef(null)
  const nameRef = useRef(null)
  const passwordRef = useRef(null)
  const confirmPasswordRef = useRef(null)

  const theme = useTheme()
  const { register, isLoading, error, cleanError } = useAuth()
  const { showSnack } = useSnackBar()

  // #region Register
  const handlePress = async () => {
    const user = { email, name, password, confirmPassword }
    const session = await register(user).catch((err) =>
      console.log("[-] Register screen: ", err)
    )

    if (session) {
      showSnack("Usuario registrado exitosamente", "success")
      router.replace("Home.screen")
    }
  }

  useEffect(() => {
    console.log("error -> ", error)
    if (error?.path === "email") {
      emailRef.current?.shake()
      setEmailErr(error?.message)
    } else if (error?.path === "name") {
      nameRef.current?.shake()
      setNameErr(error?.message)
    } else if (error?.path === "password") {
      passwordRef.current?.shake()
      setPassErr(error?.message)
    } else if (error?.path === "confirmPassword") {
      confirmPasswordRef.current?.shake()
      setConfirmPassErr(error?.message)
    } else if (error?.path === "all") {
      emailRef.current?.shake()
      nameRef.current?.shake()
      passwordRef.current?.shake()
      confirmPasswordRef.current?.shake()
      showSnack(error?.message, "error")
    } else if (error?.path === "") {
      showSnack(error?.message, "error")
    }
  }, [error, showSnack])

  useEffect(() => {
    const result =
      email.length > 0 &&
      name.length > 0 &&
      password.length > 5 &&
      confirmPassword.length > 5 &&
      password === confirmPassword
    setEnable(result)
    if (password !== confirmPassword && confirmPassword.length > 5)
      setConfirmPassErr("Las contraseñas no coinciden")
    else setConfirmPassErr("")
  }, [email, name, password, confirmPassword])

  useEffect(() => {
    cleanError()
  }, [cleanError])

  return (
    <>
      <Background />
      <View style={loginStyles.mainContainer}>
        {
          // #region Ligths
        }

        {
          // #region Form
        }
        <View style={[loginStyles.container]}>
          {/* <View style={{ marginBottom: 280 }} /> */}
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
              entering={FadeInDown.duration(1000).springify()}
              style={loginStyles.form}
            >
              <Input
                ref={emailRef}
                placeholder="Correo electrónico"
                value={email}
                // setValue={setEmail}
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
                onSubmitEditing={() => nameRef.current?.focus()}
              />
            </Animated.View>
            <Animated.View
              entering={FadeInDown.delay(200).duration(1000).springify()}
              style={loginStyles.form}
            >
              <Input
                ref={nameRef}
                placeholder="Nombre"
                value={name}
                // setValue={setEmail}
                onChangeText={(text) => {
                  setName(text)
                  if (nameErr !== "") setNameErr("")
                }}
                leftIcon="account"
                error={nameErr}
                // keyboardType=""
                autoComplete="name"
                textContentType="name"
                maxLength={64}
                autoCapitalize="sentences"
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
                // setValue={setPassword}
                onChangeText={(text) => {
                  setPassword(text)
                  if (passErr !== "") setPassErr("")
                }}
                leftIcon="lock"
                isPassword
                error={passErr}
                textContentType="password"
                maxLength={64}
                enterKeyHint="next"
                onSubmitEditing={() => confirmPasswordRef.current?.focus()}
              />
            </Animated.View>
            <Animated.View
              entering={FadeInDown.delay(400).duration(1000).springify()}
              style={loginStyles.form}
            >
              <Input
                ref={confirmPasswordRef}
                placeholder="Confirmar contraseña"
                value={confirmPassword}
                setValue={setConfirmPassword}
                leftIcon="lock"
                isPassword
                error={confirmPassErr}
                onChangeText={(text) => {
                  setConfirmPassword(text)
                  if (confirmPassErr !== "") setConfirmPassErr("")
                }}
                textContentType="password"
                maxLength={64}
                enterKeyHint="done"
              />
            </Animated.View>
            {
              // #region Buttons
            }
            <Animated.View
              entering={FadeInDown.delay(600).duration(1000).springify()}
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
                Registrarse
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
                Ya tienes una cuenta?
              </Text>
              <TouchableOpacity
                onPress={() => router.replace("/(auth)/Login.screen")}
              >
                <Text
                  style={{
                    color: theme.colors.tertiary,
                    fontWeight: "bold",
                    fontSize: 16,
                  }}
                >
                  {" "}
                  Iniciar
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </View>
      </View>
    </>
  )
}

export default Register
