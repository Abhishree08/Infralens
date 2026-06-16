import React from 'react';
import Card from './Card';

const Feature = () => {
  // Pure, simple everyday English without any tech jargon
  const softwareModules = [
    {
      icon: "🏗️",
      userHeading: "Project Tracker",
      description: "See what is being built around you[cite: 99]. Check live building progress, cost details, and expected completion dates easily[cite: 5, 12, 35, 56, 60]."
    },
    {
      icon: "🚧",
      userHeading: "Traffic Alerts",
      description: "Avoid delays on the road[cite: 97]! Get instant notifications for any blocked roads and find clear alternative routes[cite: 16, 32, 64, 68, 72, 99]."
    },
    {
      icon: "🔔",
      userHeading: "Local Notifications",
      description: "Save your area location to receive automatic updates on your dashboard layout whenever a new public project starts near you[cite: 27, 44, 45, 46, 96, 99]."
    },
    {
      icon: "⭐",
      userHeading: "Dual Ratings",
      description: "Check trusted official government grading side-by-side with genuine public star ratings and feedback reviews[cite: 38, 39, 73, 75, 76, 78, 79, 80, 95, 99]."
    }
  ];

  return (
    <section className="bg-gray-50 py-16 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Simple Title Section */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Dashboard Features</h2>
          <p className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl tracking-tight">
            Everything you can do
          </p>
          <p className="mt-3 text-sm text-gray-500">
            A simple, clean portal built to keep you informed about your city's growth.
          </p>
        </div>

        {/* Small, compact 4-column layout layout grid distribution */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
          {softwareModules.map((module, index) => (
            <Card 
              key={index}
              icon={module.icon}
              userHeading={module.userHeading}
              description={module.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Feature;