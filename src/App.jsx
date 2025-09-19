import React from 'react'
import Home from './pages/Home'
// import Clicker from './pages/cwork'
import Service from './pages/Service'
import Project from './pages/Project'
import Notfound from './pages/Notfound'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'

function App() {
  return (
   <>
   <Router>
    <Routes>
      <Route index element={<Home />} />
      <Route path='/service' element ={<Service />} />
      <Route path='/project' element = {<Project />} />
         <Route path='/login' element = {<Login />} />
      <Route path='*' element={<Notfound />} />
      <Route path='signup' element={<Signup />} />
      
    </Routes>
   </Router>

   </>
  )
}

export default App
