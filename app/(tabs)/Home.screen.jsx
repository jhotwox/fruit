import { router, useFocusEffect } from "expo-router"
import { useEffect, useState } from "react"
import { ScrollView, View } from "react-native"
import { Text, useTheme } from "react-native-paper"
import { useSharedValue } from "react-native-reanimated"
import { Background, Card, Modal } from "../../components"
import { AddFruit } from "../../components/AddFruit"
import { useAuth } from "../../contexts/Auth.context"
import { useFruit } from "../../contexts/Fruit.context"
import mainStyles from "../../styles/common.style"

const Home = () => {
  const { isLoggedIn, isLoading: isAuthLoading } = useAuth()
  const theme = useTheme()
  const fabAnimation = useSharedValue(0)
  const [isOpen, setIsOpen] = useState(false)
  const [isVisibleAddModal, setIsVisibleAddModal] = useState(false)

  const { items, everyone, reserved, isLoading: isFruitLoading } = useFruit()

  useFocusEffect(() => {
    console.log("Home screen focused")
    fabAnimation.value = 0
  })

  useEffect(() => {
    if (!isAuthLoading && !isLoggedIn) {
      router.replace("/Login.screen")
    }
  }, [isLoggedIn, isAuthLoading])

  // useEffect(() => {
  //   fabAnimation.value = withTiming(isVisibleAddModal ? 1 : 0, {
  //     duration: 300,
  //   })
  //   // console.log(first)
  // }, [isVisibleAddModal])

  const handleAddPress = () => {
    setIsOpen((prev) => !prev)
    setIsVisibleAddModal((prev) => !prev)
  }

  const handleCloseModal = () => {
    setIsOpen(false)
    setIsVisibleAddModal(false)
  }

  return (
    <View style={mainStyles.mainContainer}>
      <Background background={theme.colors.background} />
      <ScrollView>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            padding: 16,
            paddingTop: 32,
          }}
        >
          <Text
            variant="displaySmall"
            style={{ fontWeight: "bold", color: theme.colors.tertiary }}
          >
            General
          </Text>
          <View
            style={{
              backgroundColor: theme.colors.surface,
              borderRadius: 16,
              padding: 8,
              // flex: 1,
              marginTop: 8,
            }}
          >
            {everyone.map((item) => (
              <Card key={item.id} item={item} />
            ))}
            {everyone.length === 0 && !isFruitLoading && (
              <Text variant="bodyLarge" theme={theme}>
                No se encontraron elementos. Agrega algunos!
              </Text>
            )}
          </View>
        </View>
      </ScrollView>

      <AddFruit
        isOpen={isOpen}
        visible={true}
        animatedValue={fabAnimation}
        onPress={handleAddPress}
        onStateChange={({ open }) => {
          setIsOpen(open)
          setIsVisibleAddModal(open)
        }}
      />
      <Modal visible={isVisibleAddModal} onClose={handleCloseModal}>
        <View style={{ padding: 16 }}>
          <View style={{ height: 100, backgroundColor: "lightgray" }} />
        </View>
      </Modal>
    </View>
  )
}

export default Home

// const styles = StyleSheet.create({
//   button: {
//     // marginTop: 120,
//     // alignSelf: "center"
//   },
// })
