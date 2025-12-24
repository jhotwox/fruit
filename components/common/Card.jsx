import { BlurView } from "expo-blur"
import { Image, StyleSheet, View } from "react-native"
import { Text, useTheme } from "react-native-paper"
import { getImageUri } from "../../utils/image_url"

export const Card = ({ item }) => {
  const uri = getImageUri(item.name)
  const theme = useTheme()

  return (
    <View style={{ overflow: "hidden", borderRadius: 16, backgroundColor: "rgba(0, 0, 0, 0.1)" }}>
      <BlurView style={[style.container]} intensity={50}>
        {/* <View
      style={[
        style.container,
        {
          padding: 16,
          alignItems: "center",
          marginBottom: 16,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 5,
        },
      ]}
    > */}
        <Image source={uri} style={{ width: 80, height: 80 }} />
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            // marginTop: 8,
          }}
        >
          <View
            style={{
              backgroundColor: theme.colors.background,
              borderRadius: 50,
              paddingHorizontal: 6,
              alignItems: "center",
            }}
          >
            <Text variant="titleLarge" style={{ fontWeight: "bold" }}>
              {item.everyone_value}
            </Text>
          </View>
        </View>
        {/* </View> */}
      </BlurView>
    </View>
  )
}

const style = StyleSheet.create({
  container: {
    // borderRadius: 16,
    // width: 150,
    // height: 140,
    padding: 4,
  },
})
