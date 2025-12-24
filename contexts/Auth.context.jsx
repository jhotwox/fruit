import { AuthApiError } from "@supabase/supabase-js"
import { AxiosError } from "axios"
import { router } from "expo-router"
import { createContext, useContext, useEffect, useState } from "react"
import { ZodError } from "zod"
import { profileRequest } from "../api/auth.api"
import { supabase } from "../api/supabase"
import { handleAxiosError } from "../handlers/axios.handler"
import { handleSupabase } from "../handlers/supabase.handler"
import { handleZodError } from "../handlers/zod.handler"
import { LoginValidator, RegisterValidator } from "../validators/auth.validator"

const AuthContext = createContext({
  session: undefined,
  profile: undefined,
  isLoading: true,
  isLoggedIn: false,
})

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchSession = async () => {
      setIsLoading(true)

      const {
        data: { session },
        error: err,
      } = await supabase.auth.getSession()

      if (err) console.error("Error fetching session: ", err)

      setSession(session)
      setIsLoading(false)
    }

    fetchSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log("Auth state changed: ", { event: _event, session })
      setSession(session)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true)

      if (session) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single()

        setProfile(data)
        router.replace("Home.screen")
      } else {
        setProfile(null)
      }

      setIsLoading(false)
    }

    fetchProfile()
  }, [session])

  // Protect routes
  // useEffect(() => {
  //   if (!isLoading) {
  //     if (!session) {
  //       router.replace("Login.screen")
  //     } else {
  //       router.replace("Home.screen")
  //     }
  //   }
  // }, [session])

  const login = async (credentials) => {
    try {
      setIsLoading(true)
      setError(null)

      const valid = LoginValidator.safeParse(credentials)

      if (!valid.success) throw valid.error

      if (!valid.data) throw "Datos inválidos"

      const { error: loginError } = await supabase.auth.signInWithPassword(
        credentials
      )

      if (loginError) {
        console.log("Type of error: ", typeof loginError)
        throw loginError
      }
    } catch (err) {
      let message = "Error desconocido"
      let path = ""

      console.log("[-] Auth context login error: ", err)

      if (err instanceof ZodError) [message, path] = handleZodError(err)
      else if (err instanceof AxiosError)
        [message, path] = handleAxiosError(err)
      else if (err instanceof AuthApiError)
        [message, path] = handleSupabase(err)
      else if (typeof err === "string") {
        message = err
      } else if (Array.isArray(err)) {
        message = err.join(", ")
      } else if (err instanceof Error) {
        message = err.message
        path = err.stack
      }

      setError({ message, path, id: Date.now() })
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (user) => {
    try {
      setIsLoading(true)
      setError(null)

      const valid = RegisterValidator.safeParse(user)

      if (valid.error) throw valid.error

      if (!valid.data) throw "Error al validar los datos"

      const { data, error: registerError } = await supabase.auth.signUp({
        email: user.email,
        password: user.password,
        options: {
          data: {
            display_name: user.name,
          },
        },
      })

      if (registerError) throw registerError

      return data.session
    } catch (err) {
      let message = "Error desconocido"
      let path = ""

      console.log("[-] Auth context register error: ", err)

      if (err instanceof ZodError) [message, path] = handleZodError(err)
      else if (err instanceof AxiosError)
        [message, path] = handleAxiosError(err)
      else if (err instanceof AuthApiError)
        [message, path] = handleSupabase(err)
      else if (typeof err === "string") {
        message = err
      } else if (Array.isArray(err)) {
        message = err.join(", ")
      } else if (err instanceof Error) {
        message = err?.message
        path = err?.stack
      }

      setError({ message, path, id: Date.now() })
    } finally {
      setIsLoading(false)
    }
  }

  const getUser = async () => {
    try {
      setIsLoading(true)
      setError(null)

      if (!session) throw "No hay token disponible"

      const profile = await profileRequest(session)

      if (profile?.id) {
        // setUser(profile)
        return profile
      } else {
        throw "Error al obtener el perfil"
      }
    } catch (err) {
      let message = "Error desconocido"
      let path = ""

      console.log("[-] Auth context profile error: ", err)

      if (err instanceof ZodError) [message, path] = handleZodError(err)
      else if (err instanceof AxiosError)
        [message, path] = handleAxiosError(err)
      else if (typeof err === "string") {
        message = err
      } else if (Array.isArray(err)) {
        message = err.join(", ")
      } else if (err instanceof Error) {
        message = err.message
        path = err.stack
      }

      setError({ message, path, id: Date.now() })
    } finally {
      setIsLoading(false)
    }
  }

  const cleanError = () => {
    setError(null)
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        profile,
        login,
        register,
        getUser,
        cleanError,
        isLoading,
        error,
        isLoggedIn: !!session && !!session.user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
