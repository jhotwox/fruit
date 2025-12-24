import { StyleSheet } from "react-native"
import { FAB } from "react-native-paper"
import Reanimated, { PinwheelIn } from "react-native-reanimated"

export const AddFruit = ({
  isOpen = false,
  visible = true,
  iconName = "plus",
  onPress,
  onStateChange = () => {},
  style,
  animatedValue,
}) => {
  return (
    <Reanimated.View
      style={{ flex: 1, width: "100%" }}
      entering={PinwheelIn.delay(200).duration(500).springify()}
    >
      <FAB.Group
        open={isOpen}
        visible={visible}
        icon={isOpen ? "fruit-watermelon" : iconName}
        actions={[]}
        onStateChange={onStateChange}
        onPress={onPress}
        style={[styles.fabStyle, style]}
        backdropColor='transparent'
      />
    </Reanimated.View>
  )
}

const styles = StyleSheet.create({
  fabStyle: {
    bottom: 140,
    // right: -16,
    elevation: 5
  },
  centerContainer: {
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    width: "100%",
    height: 80,
    zIndex: 10,
  },
})
