import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Footer from './Component/Footer'
import Home from './Component/Home'
import Topbar from './Component/Topbar'
import Views from './Component/Views'
import RestaurantDetail from './Component/RestaurantDetail'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)
  const name='mommuu'
  console.log(name)
  console.log(count)

  return (
    <>
    <Topbar />
      <Routes>  
        <Route path='/' element={<Home />} />
        { <Route path='/views/:id' element={<Views />} /> }
        <Route path='/restaurant/:id' element={<RestaurantDetail />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
