import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import CarDetails from './pages/CarDetails'
import Cars from './pages/Cars'
import MyBookings from './pages/MyBookings'
import Footer from './components/Footer'
import Layout from './pages/Owner/Layout'
import Dashboard from './pages/Owner/Dashboard'
import AddCar from './pages/Owner/AddCar'
import ManageBookings from './pages/Owner/ManageBookings'
import ManageCars from './pages/Owner/ManageCars'
import Login from './components/Login'
import {Toaster} from "react-hot-toast"
import { useAppContext } from './context/AppContext'
import BecomeOwner from './components/BecomeOwner'
import OwnerRequests from "./pages/Owner/OwnerRequests";

const App = () => {

  const isOwnerPath = useLocation().pathname.startsWith('/owner')

  const {showLogin, isMainOwner } = useAppContext()

  return (
    <>
      <Toaster />
      
      {showLogin && <Login />}
      
      {!isOwnerPath && <Navbar />}
      
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/car-details/:id' element={<CarDetails />} />
        <Route path='/cars' element={<Cars />} />
        <Route path='/my-bookings' element={<MyBookings />} />

        <Route path="/become-owner" element={<BecomeOwner />} />

        <Route path='/owner' element={<Layout/>}>
          <Route index element={<Dashboard/>} />
          <Route path='add-car' element={<AddCar/>} />
          <Route path='manage-cars' element={<ManageCars/>} />
          <Route path='manage-bookings' element={<ManageBookings/>} />
          <Route path="requests" element={isMainOwner ? <OwnerRequests /> : <Navigate to="/" replace />}/>
        </Route>
      </Routes>

      {!isOwnerPath && <Footer />}
      
    </>
  )
}

export default App
