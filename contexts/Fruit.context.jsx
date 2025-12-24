import { useContext, useEffect, useState } from "react"
import { supabase } from "../api/supabase"

const { createContext } = require("react")

const FruitContext = createContext({
  isLoading: true,
  items: undefined,
})

export const FruitProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [items, setItems] = useState([])
  const [everyone, setEveryone] = useState([])
  const [reserved, setReserved] = useState([])
  
  const TABLE = "item"

  useEffect(() => {
    fetchItems()
  }, [])

  useEffect(() => {
    // console.log("Items updated: ", items)
    setEveryone(items.filter(item => item.everyone_value !== 0))
    setReserved(items.filter(item => item.reserved_value !== 0))
    console.log("Everyone items: ", everyone)
    console.log("Reserved items: ", reserved)
  }, [items])

  const fetchItems = async () => {
    setIsLoading(true)
    
    try {
      const { data, error } = await supabase.from(TABLE).select("*")

      if (error) throw error

      setItems(data || [])
      console.log("Fetched items: ", data)
    } catch (err) {
      console.log("Error fetching items: ", err)
    } finally {
      setIsLoading(false)
    }
  }

  const addItem = async (item) => {
    setIsLoading(true)

    try {
      const { error } = await supabase.from(TABLE).insert([item])

      if (error) throw error

      setItems([...items, item])
    } catch (err) {
      console.error("Error adding item: ", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <FruitContext.Provider value={{ isLoading, items, everyone, reserved, addItem }}>
      {children}
    </FruitContext.Provider>
  )
}

export const useFruit = () => useContext(FruitContext)
