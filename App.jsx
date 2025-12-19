import { useState, useEffect } from 'react'
import Navbar from './Components/navbar/Navbar'

const App = () => {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  // save theme whenever it changes
  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className={`container ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App
