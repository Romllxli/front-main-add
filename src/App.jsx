import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Registration from './pages/Registration'
import Login from './pages/Login'
import Order from './pages/Order'

function App() {
  return (
    <div className="App">
      
      <Routes>
        <Route path="/" element={<><Header /><Home /></>} />
        <Route path="/registration" element={<><Header /><Registration /></>} />
        <Route path="/login" element={<><Header /><Login /></>} />
        <Route path="/order" element={<Order />} />
      </Routes>
    </div>
  )
}

export default App
