const images = {
  manzana: require("../assets/images/fruits/apple.png"),
  uvas_verdes: require("../assets/images/fruits/green_grapes.png"),
  // naranja: "/assets/images/fruits/orange.png",
}

const formatName = (name) => name.toLowerCase().replace(/ /g, "_")
  // name.toLowerCase().replace(" ", "_")

export const getImageUri = (name) =>
  images[formatName(name)] || require("../assets/images/fruits/not_found.png")
