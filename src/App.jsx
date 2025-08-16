import { useState } from 'react'
import './App.css'
import TypingSpeedTest from './Typing/TypingSpeedTest'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TypingSpeedTest />
    </>
  )
}

export default App
