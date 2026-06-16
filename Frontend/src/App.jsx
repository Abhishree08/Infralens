import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Projects from "./Pages/Projects";
import Alerts from './Pages/Alerts';
import Home from './pages/Home';
const App = () => {
  return (
    <div>
       <Routes>
        <Route path='/login' element={<Login/>}/>
         <Route path='/register' element={<Register/>}/>
           <Route path="/dashboard" element={<Projects />} />
           <Route path="/alert" element={<Alerts />} />
           <Route path="/"  element={<Home/>}/>
      </Routes>
    </div>
  )
}

export default App
