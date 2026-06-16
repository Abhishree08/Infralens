import React from 'react';

const Card = ({ icon, userHeading, description }) => {
  return (
    <div className="flex flex-col bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div className="flex items-center gap-3 mb-3">
        {/* Simple crisp icon */}
        <span className="text-2xl bg-slate-50 p-2 rounded-lg">{icon}</span>
        {/* Simple, clear heading */}
        <h3 className="text-base font-bold text-gray-900 tracking-tight">
          {userHeading}
        </h3>
      </div>

      {/* Simple everyday English description */}
      <p className="text-sm text-gray-500 leading-relaxed flex-grow">
        {description}
      </p>

      {/* Small action button at the bottom */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-indigo-600 hover:text-indigo-500 cursor-pointer">
        Open Menu <span className="ml-1">&rarr;</span>
      </div>
    </div>
  );
};

export default Card;