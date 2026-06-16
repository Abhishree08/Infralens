import React from 'react';

const PurposeCard = ({ title, description, textColor, bgColor, icon }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm pt-0 pb-8 px-6 flex flex-col items-center text-center relative mt-8 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
      
      {/* 🏷️ Top Curved Tab Badge Driven by Props */}
      <div className={`absolute -top-8 w-24 h-16 ${bgColor} rounded-t-2xl flex items-center justify-center shadow-inner`}>
        <span className="text-2xl text-white select-none">{icon}</span>
        
        {/* Sleek Underlay Cutout Effect to blend with the card */}
        <div className={`absolute bottom-0 inset-x-0 h-2 ${bgColor}`}></div>
      </div>

      {/* 📝 Card Content Details */}
      <div className="mt-12 w-full">
        <h3 className={`text-2xl font-black uppercase tracking-widest ${textColor} mb-4`}>
          {title}
        </h3>
        
        {/* Clean, Simple Everyday English */}
        <p className="text-sm text-gray-500 leading-relaxed px-2 font-medium">
          {description}
        </p>
      </div>

    </div>
  );
};

export default PurposeCard;