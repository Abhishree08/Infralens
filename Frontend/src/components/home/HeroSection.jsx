import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-router-dom";

const HeroSection = () => {
 const [menuOpen, setMenuOpen] = useState(false);
 
   return (
     <div
       className="min-h-screen bg-cover bg-center relative"
       style={{
         backgroundImage:
           "url('https://akm-img-a-in.tosshub.com/aajtak/images/story/201509/shake_hand_s_650_091015064917.jpg')",
       }}
     >
       {/* LIGHT OVERLAY */}
       <div className="absolute inset-0 bg-black/50"></div>
 
       {/* CONTENT WRAPPER */}
       <div className="relative z-10 text-white">
 
         {/* HEADER */}
         <header className="absolute inset-x-0 top-0 z-50">
           <nav className="flex items-center justify-between p-6 lg:px-8">
             
             <div className="flex lg:flex-1">
               <a href="#">
                 <img
                   src="https://tailwindcss.com/plus-assets/img/logos/mark.svg"
                   alt="Logo"
                   className="h-8"
                 />
               </a>
             </div>
 
             <div className="lg:hidden">
               <button onClick={() => setMenuOpen(true)}>
                 ☰
               </button>
             </div>
 
             <div className="hidden lg:flex gap-x-12 font-bold text-lg ">
               <a href="#" className="hover:text-black">Home</a>
               <a href="#" className="hover:text-black">Projects</a>
               <a href="#" className="hover:text-black">About</a>
             </div>
 
             <div className="hidden lg:flex lg:flex-1 justify-end font-bold text-lg">
              <Link to="/login" className=" hover:bg-black/50">Log in →</Link>
               
             </div>
           </nav>
 
           {/* MOBILE MENU */}
           {menuOpen && (
             <div className="fixed inset-0 bg-black text-white z-50 p-6">
               <div className="flex justify-between items-center">
                 <img
                   src="https://tailwindcss.com/plus-assets/img/logos/mark.svg"
                   className="h-8"
                   alt=""
                 />
                 <button onClick={() => setMenuOpen(false)}>✕</button>
               </div>
 
               <div className="mt-10 space-y-6 text-lg font-bold ">
                 <a href="#" className="block">Home</a>
                 <a href="#" className="block">Projects</a>
                 <a href="#" className="block">About</a>
                 <a href="#" className="block">Log in</a>
               </div>
             </div>
           )}
         </header>
 
         {/* HERO SECTION */}
         <div className="relative isolate px-6 lg:px-8">
           
           <div className="min-h-screen flex flex-col justify-center items-center text-center pt-20">
             
             {/* 🔥 ANIMATED HEADING */}
             <h1 className="text-5xl font-extrabold sm:text-6xl leading-tight">
               <Typewriter
                 words={[
                   "Know What’s Being Built Around You",
                   "Clarity in Construction. Transparency in Action",
                   "Track Government Projects in Real-Time"
                 ]}
                 loop={true}
                 cursor
                 cursorStyle="|"
                 typeSpeed={70}
                 deleteSpeed={40}
                 delaySpeed={1500}
               />
             </h1>
 
             {/* SUBTEXT */}
             <p className="mt-6 text-lg font-semibold text-gray-200 max-w-xl">
               Stay updated with project progress, costs, timelines, and traffic alerts. Get notified when work starts near you.
             </p>
 
             {/* BUTTONS */}
             <div className="mt-10 flex gap-6">
               <button className="bg-purple-600 cursor-pointer px-6 py-3 rounded-md hover:bg-purple-700 text-white font-semibold transition">
                 View Projects
               </button>
 
               <button className="border border-white px-6 py-3 rounded-md cursor-pointer hover:bg-white hover:text-black text-white font-semibold transition">
                 Get Updates →
               </button>
             </div>
 
           </div>
         </div>
 
       </div>
     </div>
   );
}

export default HeroSection