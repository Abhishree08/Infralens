import React from 'react';

const Hero = () => {
  return (
    <div className="relative isolate overflow-hidden bg-white min-h-[85vh] flex flex-col items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
      
      {/* 🔮 Background Soft Blurry Gradient Spotlights (Exact matching your image) */}
      <div 
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" 
        aria-hidden="true"
      >
        <div 
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
          style={{
            clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
          }}
        />
      </div>

      {/* 🏷️ Top Announcement Badge */}
      <div className="mb-8 flex justify-center z-10">
        <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20 bg-white/80 backdrop-blur-sm shadow-sm transition-all">
          Announcing live local traffic updates.{' '}
          <a href="#features" className="font-semibold text-indigo-600 ml-1 hover:text-indigo-500">
            Read more <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>

      {/* 📝 Main Content Wrapper */}
      <div className="mx-auto max-w-3xl text-center z-10">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl leading-tight">
          Clarity in Construction,<br />
          <span className="text-slate-800">Transparency in Action.</span>
        </h1>
        
        <p className="mt-6 text-lg leading-8 text-gray-600 max-w-xl mx-auto">
          Stay updated with real-time progress, budget costs, implementation timelines, and localized traffic alerts. Know exactly what's being built around your neighborhood.
        </p>

        {/* 🚀 Premium Tailwind UI Buttons */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <button
            type="button"
            className="rounded-md bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
          >
            View Projects
          </button>
          <button
            type="button"
            className="text-sm font-semibold leading-6 text-gray-900 flex items-center hover:text-gray-600 transition-colors"
          >
            Learn more <span className="ml-1" aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>

      {/* 🔮 Bottom Right Soft Glow Spot */}
      <div 
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" 
        aria-hidden="true"
      >
        <div 
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72rem]"
          style={{
            clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
          }}
        />
      </div>

    </div>
  );
};

export default Hero;