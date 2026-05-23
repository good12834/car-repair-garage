import React from 'react'
import AppRoutes from './routes'
import ChatBot from './components/ChatBot'
import { AuthProvider } from './contexts/AuthContext'
import './styles/index.css'

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AppRoutes />
        <ChatBot />
      </div>
    </AuthProvider>
  )
}

export default App