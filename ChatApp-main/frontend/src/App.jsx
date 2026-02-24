import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import Login from './pages/Login'
import {Toaster} from "react-hot-toast"
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
 
 const App = () => {

  const {authUser}=useContext(AuthContext)

   return (
     <div className="w-full min-h-screen bg-[url('/bgImage.svg')] bg-cover bg-center bg-no-repeat bg-fixed ">
       <Toaster/>
       <Routes>
        <Route path='/' element={authUser? <HomePage/>: <Navigate to="/login"/>}/>
        <Route path='/login' element={!authUser ? <Login/>: <Navigate to="/"/>}/>
        <Route path='/profile' element={authUser? <ProfilePage/>: <Navigate to="/login"/>}/>
       </Routes>
     </div>
   )
 }
 
 export default App
 