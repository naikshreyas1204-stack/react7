import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { First } from './Component/First'
import Second from './Component/Second'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="main">
        <First/>
        <Second/>
      </div>
    </>
  )
}

export default App
