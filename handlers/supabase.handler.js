import { AuthApiError } from '@supabase/supabase-js'

export const handleSupabase = (err) => {
  console.log("[-] Code - Message", [err.code, err.message])
  if (err instanceof AuthApiError) {
    if (err.code === "invalid_credentials")
      return ["No se encontro al usuario", "all"]
    if (err.code === "email_address_invalid")
      return ["Correo electronico invalido", "email"]
    if (err.code === "user_not_found")
      return ["No se encontro el usuario", "email"]
    if (err.code === "weak_password")
      return ["La contraseña es muy corta", "password"]
    if (err.code === "user_already_exists")
      return ["El usuario ya existe", "email"]
    return [err.message, "unknown"]
  }
}