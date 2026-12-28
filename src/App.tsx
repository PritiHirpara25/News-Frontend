import { RouterProvider } from 'react-router-dom'
import './App.css'
import router from './routes'
import { Toaster } from './components/toaster'
import { AuthProvider } from './context/auth-context'

function App() {

  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position='top-right' />
    </AuthProvider>
  )
}

export default App
