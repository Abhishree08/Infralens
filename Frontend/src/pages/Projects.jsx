import React, { useState, useEffect } from "react";
import ProjectHeader from "../Components/project/ProjectHeader";
import ProjectFilters from "../Components/project/ProjectFilters";
import ProjectCard from "../Components/project/ProjectCard"; // Check kar lena aapka folder structure sahi ho
import axios from "axios";

const Projects = () => {
  // 1. Saari States
  const [city, setCity] = useState("Loading...");
  const [projects, setProjects] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("All");

useEffect(() => {
  const fetchPortalData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:3000/project/", {
        withCredentials: true,
      });

      // 🔥 FIX: Ab direct backend se aayi hui real verified city set hogi
      if (response.data && response.data.success) {
        setProjects(response.data.projects);
        setCity(response.data.city); // 👈 Ekdum perfect fallback free binding!
      }
    } catch (error) {
      console.error("Backend se data fetch nahi ho paya:", error);
      setCity("Unknown Location");
    } finally {
      setLoading(false);
    }
  };

  fetchPortalData();
}, []);

  // 3. Counts Calculation (JavaScript magic)
  const totalAll = projects.length;
  const totalOngoing = projects.filter((p) => p.status === "Ongoing").length;
  const totalCompleted = projects.filter((p) => p.status === "Completed").length;

  const dynamicCounts = {
    all: totalAll,
    ongoing: totalOngoing,
    completed: totalCompleted,
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 selection:bg-orange-500 selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Header Component */}
        <ProjectHeader city={city} />

        {/* Filters Component */}
        <ProjectFilters
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          counts={dynamicCounts}
        />

       {/* 🧱 PROJECT CARDS GRID */}
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
  {loading ? (
    <div className="col-span-full text-center py-12 text-slate-500">
      Loading projects...
    </div>
  ) : (
    // Client-side filtering logic ke sath cards render ho rahe hain
    projects
      .filter(project => selectedStatus === "All" || project.status === selectedStatus)
      .map((project, index) => (
        <ProjectCard key={project._id || index} project={project} />
      ))
  )}
</div>

      </div>
    </div>
  );
};

export default Projects;