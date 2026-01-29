import React from "react";
import { Outlet } from "react-router";
import Tasks from "../components/Tasks";
import Timer from "../components/Timer";

const Home = () => {
  
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-950 to-black p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {/* LEFT – TASKS */}
        <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-center min-h-[70vh]">
          <p className="text-white/70 text-lg tracking-wide">
            <Tasks />
          </p>
        </div>

        {/* RIGHT – TIMER */}
        <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center justify-between py-14 min-h-[70vh]">
          <Timer />
        </div>

      </div>

      <Outlet />
    </div>
  );
};

export default Home;
