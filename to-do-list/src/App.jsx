import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainContent from './components/main'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', top: '0', width: '95%', position: 'fixed', left: "1rem", }}>
          <h1 style={{fontWeight: 'bold', margin: '2rem'}}>
            To-Do List
          </h1>
          <h2>
            Date: {new Date().toLocaleDateString()}
          </h2>
      </header>
      <main>
        <MainContent />
      </main>
    </>
  )
}

export default App
