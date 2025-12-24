import { router } from "expo-router"
import { Button } from "react-native-paper"
import { supabase } from "../../api/supabase.js"

const handleLogout = async () => {
  const { error } = await supabase.auth.signOut()

  if (error) console.error("Error siging out: ", error)

  router.replace("/Login.screen")
}

export const SignOutButton = ({ ...props }) => (
  <Button mode="contained-tonal" onPress={handleLogout} {...props}>
    Cerrar sesión
  </Button>
)
