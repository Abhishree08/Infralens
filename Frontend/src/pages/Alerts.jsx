import React, { useState, useEffect } from "react";
import axios from "axios";
import AlertCard from "../components/alert/AlertCard";

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:3000/alert/", {
          withCredentials: true,
        });

        if (response.data && response.data.alerts) {
          setAlerts(response.data.alerts);
        }
      } catch (error) {
        console.error("Alerts load karne me error aaya:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased font-sans">
      {/* 🚀 Mast badhi hui width max-w-4xl */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        
        {/* 🔝 Heading On Top (No Button, Only Clean UI) */}
        <div className="pb-4 mb-6 border-b border-slate-200 flex items-center">
          <div className="flex items-center gap-2.5">
            {/* 🚨 Alert Siren Logo Beside Text */}
            <span className="text-2xl animate-pulse">🚨</span>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Alerts
            </h1>
          </div>
        </div>

        {/* 📢 ALERTS FEED WITH GAP */}
        {loading ? (
          <div className="text-center py-12 text-xs font-bold text-slate-400 uppercase tracking-widest animate-pulse">
            Loading Feeds...
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {alerts.length > 0 ? (
              alerts.map((alert, index) => (
                <AlertCard key={alert._id || index} alert={alert} />
              ))
            ) : (
              <div className="text-center py-16 text-slate-400 text-xs font-bold bg-white border border-dashed rounded-xl">
                NO ACTIVE ALERTS
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Alerts;