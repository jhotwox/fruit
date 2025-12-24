import { router } from "expo-router"
import { useEffect } from "react"
import { StyleSheet, View } from "react-native"
import { Button, useTheme } from "react-native-paper"
import { Background } from "../../components"
import { SignOutButton } from "../../components/auth/SignOutButton"
import { useAuth } from "../../contexts/Auth.context"
import { useSnackBar } from "../../contexts/SnackBar.context"
import mainStyles from "../../styles/common.style"

const Profile = () => {
  const { isLoggedIn, isLoading } = useAuth()
  const theme = useTheme()
  const { showSnack } = useSnackBar()

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.replace("/Login.screen")
    }
  }, [isLoggedIn, isLoading])

  const showSnackBar = () => {
    const random = Math.floor(Math.random() * 3)
    if (random === 0)
      showSnack("Sucess", "success")
    else if (random === 1)
      showSnack("Info", "info")
    else if (random === 2)
      showSnack("Error", "error")
  }

  return (
    <View style={mainStyles.mainContainer}>
      <Background background={theme.colors.background} />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <SignOutButton style={styles.button} />
        <Button mode="contained-tonal"onPress={showSnackBar}>Show snackBar</Button>
      </View>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({
  button: {
    marginBottom: 16,
    // marginTop: 120,
    // alignSelf: "center"
  },
})
