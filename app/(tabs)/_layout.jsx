import { BlurView } from "expo-blur"
import { Tabs } from "expo-router"
import { useEffect } from "react"
import { StyleSheet } from "react-native"
import { Icon, useTheme } from "react-native-paper"
import Reanimated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

const DURATION = 500

const AnimatedTabIcon = ({ focused, icon, primary = false }) => {
  const theme = useTheme()
  const value = useSharedValue(0)
  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [{ scale: interpolate(value.value, [0, 1], [1, 1.1]) }],
    }
  })

  const animatedBubbleStyles = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: !value.value * 200 }],
    }
  })

  useEffect(() => {
    if (focused) {
      value.value = withTiming(1, { duration: DURATION })
      // if (otherValue) otherValue.value = withTiming(0, { duration: DURATION })
    } else {
      value.value = withTiming(0, { duration: DURATION })
    }
  }, [focused, value])

  useEffect(() => {
    // value.value = withTiming(focused ? 0 : 1, { duration: DURATION })
  }, [focused])

  return (
    <Reanimated.View style={[animatedStyles, {}]}>
      {primary && (
        <Reanimated.View
          style={[
            animatedBubbleStyles,
            {
              position: "absolute",
              // elevation: 4,
              alignSelf: "center",
              zIndex: 1,
              width: 50,
              height: 30,
              borderRadius: 25,
              overflow: "hidden",
            },
          ]}
        >
          <BlurView
            tint={theme.dark ? "dark" : "prominent"}
            intensity={50}
            style={StyleSheet.absoluteFill}
          />
        </Reanimated.View>
      )}
      <Icon
        size={28}
        source={focused ? icon : `${icon}-outline`}
        // theme={theme}
        color={focused ? theme.colors.secondary : theme.colors.backdrop}
      />
    </Reanimated.View>
  )
}

const Auth = () => {
  const homeValue = useSharedValue(0)
  const profileValue = useSharedValue(0)
  const theme = useTheme()

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,
        tabBarLabelStyle: styles.tabBarLabelStyle,
        tabBarActiveTintColor: theme.colors.secondary,
        tabBarInactiveTintColor: theme.colors.backdrop,
        // tabBarPosition: "top",
        tabBarItemStyle: { marginTop: 2 },
        tabBarBackground: () => (
          <BlurView
            tint={theme.dark ? "dark" : "dark"}
            intensity={100}
            // style={StyleSheet.absoluteFill}
          />
        ),
        // tabBarStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Tabs.Screen
        name="Home.screen"
        options={{
          title: "Inicio",
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon
              focused={focused}
              icon={"home"}
              primary={true}
              // otherValue={profileValue}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Profile.screen"
        options={{
          title: "Perfil",
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon
              focused={focused}
              icon={"account"}
              // otherValue={homeValue}
            />
          ),
        }}
      />
    </Tabs>
  )
}

export default Auth

const styles = StyleSheet.create({
  tabBarStyle: {
    position: "absolute",
    bottom: 16,
    // elevation: 1,
    borderRadius: 50,
    height: 60,
    marginHorizontal: 16,
    // marginRight: 90,
  },
  tabBarLabelStyle: {
    fontSize: 12,
    marginBottom: 8,
    fontWeight: "bold",
  },
})
