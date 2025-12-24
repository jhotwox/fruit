import { SplashScreen } from 'expo-router';
import { useAuth } from '../contexts/Auth.context.jsx';

SplashScreen.preventAutoHideAsync()

export const SplashScrenController = () => {
  const { isLoading } = useAuth()

  if (!isLoading)
    SplashScreen.hideAsync()

  return null
}