import {useState} from 'react'
import './App.css' 
import Navbar from './Components/NavbarComponrnt/Bavbar'
import {  Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import Listing from './Pages/Listings'
import Bookings from './Bookikng'

function App() {

  return (
    <>
    <Navbar/>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Listings' element={<>listings</>}/>
      <Route path='/bookings'  element={<>Bookings</>}/>
    </Routes>
    </>
  )
}

export default App