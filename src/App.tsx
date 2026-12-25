import { useState } from 'react'
import './App.css'
import { Button } from './components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <h1 className='text-red-500 text-4xl'>
      Priti
      <Button>Click me</Button>
    </h1>
  )
}

export default App
