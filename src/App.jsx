import { useState } from 'react'
import './App.css'

function App() {

  const [mode, setMode] = useState('Light')
  const [user, setUser] = useState({
    firstName: 'Chris',
    lastName: 'South',
    hasPets: false,
    age: 36,
    darkModeSetting: 'dark'
  })

  const handleMode = (modeValue) => {
    console.log(modeValue)
    setMode(modeValue)
  }

  // const handleLightMode = () => {
  //   console.log('Light Mode')
  //   setIsDarkMode(false)
  //   console.log(isDarkMode)
  // }

  // console.log(isDarkMode)
  // console.log(user)

  return (
    <div className={mode}>
      <h1>Hello World!</h1>
      <p>Hello, name is {user.firstName}, I am {user.age} and {user.hasPets ? "I have pets" : "I do not have pets"}.</p>
      <button onClick={() => handleMode('dark')}>Dark Mode</button>
      <button onClick={() => handleMode('light')}>Light Mode</button>
      <button onClick={() => handleMode('neon')}>Neon Mode</button>
      <button onClick={() => handleMode('night')}>Night Mode</button>
    </div>
  )
}

export default App