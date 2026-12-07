import { useState } from 'react'
import './App.css'
import { CakeList } from './components/CakeLists'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Sütemények</h1>
    <CakeList></CakeList>

    </>
  )
}

export default App
