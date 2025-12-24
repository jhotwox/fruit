import { useEffect, useState } from "react"
import { Dimensions, Pressable, StyleSheet } from "react-native"
import { Surface } from "react-native-paper"
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

const { width } = Dimensions.get("window")

export const Modal = ({
  visible,
  onClose,
  children,
  duration = 300,
  padding = 0,
}) => {
  const [show, setShow] = useState(visible)
  const translateX = useSharedValue(width)
  const animation = useSharedValue(0)

  useEffect(() => {
    if (visible) {
      setShow(true)
      animation.value = withTiming(1, { duration })
      translateX.value = withTiming(0, {
        duration,
        easing: Easing.inOut(Easing.exp),
      })
    } else {
      animation.value = withTiming(0, { duration })
      translateX.value = withTiming(
        width,
        { duration, easing: Easing.inOut(Easing.exp) },
        () => {
          runOnJS(setShow)(false)
        }
      )
    }
  }, [visible])

  const modalStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: animation.value,
  }))

  const opacityStyle = useAnimatedStyle(() => ({
    opacity: animation.value,
  }))

  if (!show) return null

  return (
    <Animated.View style={[styles.overlay, opacityStyle]}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <Animated.View style={[styles.modal, modalStyle]}>
        <Surface
          elevation={2}
          style={[
            { marginHorizontal: 16, gap: 16, borderRadius: 8 },
            { padding },
          ]}
        >
          {children}
        </Surface>
      </Animated.View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  modal: {
    width: width * 1,
    // borderRadius: 16,
    // padding: 24,
    // backgroundColor: "#fff",
    // elevation: 4,
    // shadowColor: "#000",
    // shadowOpacity: 0.2,
    // shadowRadius: 8,
    // shadowOffset: { width: 0, height: 2 },
  },
})
