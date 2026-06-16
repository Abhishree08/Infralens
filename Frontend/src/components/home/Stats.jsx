import React from 'react';

const Stats = () => {
  const statsData = [
    { number: "13.0k", label: "Ongoing Projects", icon: "🏗️" },
    { number: "202", label: "Completed Works", icon: "✅" },
    { number: "572", label: "Traffic Alerts", icon: "⚠️" },
    { number: "333", label: "Monitored Areas", icon: "📍" }
  ];

  return (
    <section className="bg-white py-16 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* 🎯 New Clean Simple English Heading Section */}
        <div className="mx-auto max-w-2xl text-center mb-10">
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Live Platform Data</p>
          <h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl tracking-tight">
            CivicTrack System Statistics
          </h2>
        </div>

        {/* 🚀 Increased size and padding for the main ribbon container */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-50 p-6 md:p-8 rounded-2xl border border-gray-200/60 shadow-sm text-center">
          
          {statsData.map((stat, index) => (
            <div 
              key={index} 
              className={`flex flex-col lg:flex-row items-center justify-center gap-4 py-4 ${
                index !== statsData.length - 1 ? 'md:border-r border-gray-200' : ''
              }`}
            >
              {/* Increased size for icon badge */}
              <span className="text-3xl bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center">
                {stat.icon}
              </span>
              
              <div className="text-center lg:text-left">
                {/* Increased number size to text-3xl / sm:text-4xl for strong emphasis */}
                <span className="block text-3xl font-black text-slate-900 tracking-tight leading-none sm:text-4xl">
                  {stat.number}
                </span>
                {/* Slightly bigger, clean label text */}
                <span className="block text-xs font-bold text-gray-500 mt-2 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Stats;