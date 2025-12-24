import { useEffect, useRef } from "react"
import { StyleSheet, View } from "react-native"
import { Button, Icon, Text, useTheme } from "react-native-paper"
import Reanimated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated"

// This is really a toast, not a snackbar

export const SnackBar = ({
  visible,
  setVisible,
  onDismiss,
  duration = 800,
  message,
  type, // success | info | warning | error
  customIcon,
}) => {
  const timeoutRef = useRef(null)

  const theme = useTheme()
  const animation = useSharedValue(0)

  useEffect(() => {
    console.log("type: ", type)
    // In animation
    animation.value = withTiming(1, { duration: 300 })

    // Clear previous timeout
    if (timeoutRef.current)
      clearTimeout(timeoutRef.current)

    // showing message
    timeoutRef.current = setTimeout(() => {
      setVisible(false)
    }, duration)
    // delay(duration).then(() => {
    //   setVisible(false)
    // })
    return () => {
      if (timeoutRef.current)
        clearTimeout(timeoutRef.current)
    }
  }, [message, setVisible, duration])

  useEffect(() => {
    // console.log("visible: ", visible)
    if (!visible) {
      console.log("type in exit: ", type)
      animation.value = withTiming(0, { duration: 300 })

      // Clear timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }
  }, [visible, duration])

  const delay = (t, val) => {
    return new Promise(resolve => setTimeout(resolve, t, val))
  }

  const snackBarStyle = () => {
    if (type === "error")
      return {
        backgroundColor: theme.colors.error,
        color: theme.colors.onError,
      }
    if (type === "success")
      return {
        backgroundColor: theme.colors.primary,
        color: theme.colors.onPrimary,
      }
    if (type === "info")
      return {
        backgroundColor: theme.colors.tertiary,
        color: theme.colors.onTertiary,
      }
    return { backgroundColor: "#333", color: "#fff" }
  }

  const snackBarIcon = () => {
    if (customIcon)
      return customIcon
    if (type === "error")
      return "alert-circle-outline"
    if (type === "success")
      return "check-circle-outline"
    if (type === "info")
      return "information-outline"
    return "bell-outline"
  }

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(animation.value, [0, 1], [0, -120], Extrapolation.CLAMP) }],
  }))

  return (
    <Reanimated.View style={animatedStyles}>
      <Button onPress={onDismiss} style={[styles.container]}>
        <View style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <Text>{message}</Text>
          {/* <Icon source={"alert-circle-outline"} size={20} color={"red"} /> */}
          <Icon source={snackBarIcon()} size={20} color={snackBarStyle.color} />
        </View>
      </Button>
    </Reanimated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    // top: "90%",
    bottom: 96,
    display: "flex",
    borderRadius: 8,
    width: "90%",
    alignSelf: "center",
    // height: 40,
    // justifyContent: "center",
  },
})

// export const SnackBar = ({
//   visible,
//   setVisible,
//   onDissmiss,
//   duration,
//   type,
//   message,
// }) => {
//   const animation = useSharedValue(0)

//   useEffect(() => {}, [visible])

//   useEffect(() => {
//     new Promise(() => setTimeout(() => setVisible(false), duration))
//   }, [duration, setVisible])

//   const animatedStyles = useAnimatedStyle(() => ({
//     transform: [{ scale: animation.value }],
//   }))

//   return (
//     <Reanimated.View style={[animatedStyles, styles]}>
//       <Text>{message}</Text>
//     </Reanimated.View>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignContent: "center",
//     position: "absolute",
//   },
// })
