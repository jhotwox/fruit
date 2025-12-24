import { createContext, useContext, useState } from "react"
import { SnackBar } from '../components/SnackBar'

const SnackBarContext = createContext({ showSnack: () => {} })

export const SnackBarProvider = ({ children }) => {
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState("")
  const [type, setType] = useState("success")
  const [duration, setDuration] = useState(2000)

  const showSnack = (msg = "", type = "success", duration = 2000) => {
    setMessage(msg)
    setType(type)
    setVisible(true)
    setDuration(duration)
  }

  return (
    <SnackBarContext.Provider value={{ showSnack }}>
      {children}
      <SnackBar
        visible={visible}
        setVisible={setVisible}
        onDismiss={() => setVisible(false)}
        duration={duration}
        message={message}
        type={type}
      />
      {/* <Snackbar
        visible={visible}
        onDismiss={() => setVisible(false)}
        duration={duration}
        style={{ backgroundColor: snackBarStyle.backgroundColor }}
        theme={{ colors: { onSurface: snackBarStyle.color } }}
      >
        {message}
      </Snackbar> */}
    </SnackBarContext.Provider>
  )
}

export const useSnackBar = () => useContext(SnackBarContext)