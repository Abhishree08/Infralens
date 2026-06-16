import React from 'react';
import PurposeCard from './PurposeCard';

const Vision = () => {
  // 🎯 High-quality customized data array in clean simple English
  const purposeData = [
    {
      title: "Mission",
      icon: "🎯",
      textColor: "text-lime-600",
      bgColor: "bg-lime-500",
      description: "To bring complete transparency to city works. We give you live tracking, clear cost updates, and progress logs for every local construction project."
    },
    {
      title: "Vision",
      icon: "👁️",
      textColor: "text-emerald-600",
      bgColor: "bg-emerald-500",
      description: "To build a smart community where road block delays are minimized. We connect residents with automated updates to keep your travel fast and smooth."
    },
    {
      title: "Values",
      icon: "💎",
      textColor: "text-cyan-600",
      bgColor: "bg-cyan-500",
      description: "Honesty and reliability drive us. We ensure accurate administrative details sit side-by-side with genuine, verified citizen feedback."
    }
  ];

  return (
    <section className="bg-gray-50/50 py-24 border-t border-gray-100 font-sans">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* 🎯 New Clean Simple English Heading Section */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Our Foundations</p>
          <h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl tracking-tight">
            Why CivicTrack Exists
          </h2>
          <p className="mt-3 text-sm text-gray-500 max-w-md mx-auto">
            The core principles and guidelines that drive our platform to serve the public.
          </p>
        </div>

        {/* 🚀 Clean 3-Column Responsive Grid Layout Matching Your Reference */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-12 sm:grid-cols-2 lg:max-w-none lg:grid-cols-3 pt-4">
          {purposeData.map((item, index) => (
            <PurposeCard 
              key={index}
              title={item.title}
              icon={item.icon}
              textColor={item.textColor}
              bgColor={item.bgColor}
              description={item.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Vision;