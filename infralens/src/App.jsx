import React from 'react'
import Hero from  './Components/Hero.jsx'
import Feature from './Components/Feature.jsx'
import Stats from './Components/Stats.jsx'
import Vision from './Components/Vision.jsx'
import Footer from './Components/Footer.jsx'
import { Routes, Route } from "react-router-dom";
import Register from "./Components/login/register";

const App = () => {
  return (
    <div>
 
   return (
    <Routes>
      <Route path="/register" element={<Register />} />
    </Routes>
  );
  
    </div>
  )
}

export default App
