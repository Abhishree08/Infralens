import React from "react";

const ProjectCard = ({ project }) => {
  // Budget ko Millions (M) me convert karne ke liye
  const formattedBudget = project.budget ? (project.budget / 1000000).toFixed(1) : "0.0";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col">
      
      {/* Image & Status Section */}
      <div className="h-48 overflow-hidden relative bg-slate-100">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback image agar main image link fail ho jaye
            e.target.src = "https://ik.imagekit.io/demo/medium_cafe_B1iTd9VbO.jpg";
          }}
        />
        <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${
          project.status === "Completed" ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
        }`}>
          {project.status}
        </span>
      </div>

      {/* Details Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-lg text-slate-800 line-clamp-1 mb-1">
            {project.name}
          </h3>
          <p className="text-slate-500 text-sm mb-4 flex items-center gap-1">
            📍 <span>{project.location}</span>
          </p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>Progress</span>
              <span>{project.progress}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  project.status === "Completed" ? "bg-emerald-500" : "bg-orange-500"
                }`}
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Leader & Budget Footer */}
        <div className="border-t border-slate-100 pt-3 mt-2 flex justify-between items-center text-xs text-slate-500">
          <div>
            <p className="font-medium text-slate-700">{project.politician}</p>
            <p className="text-[10px]">Leader</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-slate-700">₹{formattedBudget}M</p>
            <p className="text-[10px]">Budget</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProjectCard;