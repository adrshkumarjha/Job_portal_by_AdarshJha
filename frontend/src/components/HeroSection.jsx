import React, { useState } from "react";
import { Button } from "./ui/button";
import { Search, Sparkles, Briefcase, Zap, Building2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { allJobs } = useSelector((store) => store.job);

  const jobCount = allJobs?.length || 0;
  const companyCount = [
    ...new Set(allJobs?.map((job) => job?.company?._id)),
  ].filter(Boolean).length;
  const latestJob = allJobs?.[0];

  const searchJobHandler = (e) => {
    if (e) e.preventDefault();
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="relative pt-16 pb-12 lg:pt-24 overflow-hidden bg-white">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-white to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={anim.staggerContainer}
          className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8"
        >
          <motion.span
            variants={anim.slideIn}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-3 h-3" /> 2025's Leading Job Network
          </motion.span>

          <motion.h1
            variants={anim.slideIn}
            className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 leading-[1.1]"
          >
            Find Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">
              Dream Career
            </span>{" "}
            In Minutes.
          </motion.h1>

          <motion.p
            variants={anim.slideIn}
            className="text-lg text-slate-500 max-w-xl leading-relaxed font-medium"
          >
            Join thousands of professionals finding high-impact roles in
            top-tier companies worldwide.
          </motion.p>

          <motion.form
            variants={anim.slideIn}
            onSubmit={searchJobHandler}
            className="flex p-2 bg-white rounded-2xl shadow-2xl shadow-indigo-100/50 border border-slate-100 focus-within:ring-4 focus-within:ring-indigo-50 transition-all w-full max-w-xl"
          >
            <div className="flex flex-1 items-center px-4">
              <Search className="text-slate-400 mr-3" />
              <input
                type="text"
                placeholder="Search by title, skill, or company..."
                className="w-full py-4 outline-none text-slate-700 bg-transparent font-semibold placeholder:text-slate-400"
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <motion.div whileHover={anim.btnHover} whileTap={anim.btnTap}>
              <Button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 h-full px-8 rounded-xl font-bold shadow-lg shadow-indigo-200"
              >
                Search
              </Button>
            </motion.div>
          </motion.form>

          <motion.div
            variants={anim.slideIn}
            className="flex items-center justify-center lg:justify-start gap-12 w-full pt-4"
          >
            <div className="text-center lg:text-left">
              <span className="block text-3xl font-black text-slate-900 leading-none">
                {jobCount}+
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 block">
                Live Jobs
              </span>
            </div>
            <div className="w-px h-12 bg-slate-100" />
            <div className="text-center lg:text-left">
              <span className="block text-3xl font-black text-slate-900 leading-none">
                {companyCount}+
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 block">
                Top Companies
              </span>
            </div>
          </motion.div>
        </motion.div>

        <div className="hidden lg:block relative">
          <div className="absolute inset-0 bg-indigo-200/20 blur-3xl rounded-full" />
          <div className="grid grid-cols-2 gap-4 relative">
            <motion.div animate={anim.float}>
              <FloatingCard
                icon={<Zap className="text-yellow-500" />}
                title="Fast Track"
              />
            </motion.div>
            <motion.div animate={anim.float} transition={{ delay: 0.5 }}>
              <FloatingCard
                icon={<Briefcase className="text-blue-500" />}
                title="Remote"
              />
            </motion.div>

            <motion.div
              variants={anim.slideIn}
              initial="hidden"
              animate="visible"
              className="col-span-2 bg-white p-6 rounded-3xl shadow-xl border border-slate-50 mt-2"
            >
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-3">
                Recently Added
              </p>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xl shadow-lg shadow-slate-200">
                  {latestJob?.company?.name?.charAt(0) || (
                    <Building2 className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-slate-900 truncate w-48">
                    {latestJob?.title || "Hiring Now"}
                  </p>
                  <p className="text-sm text-slate-500 font-semibold">
                    {latestJob?.company?.name || "Premium Partners"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100">
                  {latestJob?.salary
                    ? `$${latestJob.salary}k`
                    : "Competitive Pay"}
                </span>
                <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-bold border border-indigo-100">
                  {latestJob?.jobType || "Full-time"}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FloatingCard = ({ icon, title }) => (
  <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-50 flex flex-col items-center gap-3 w-full">
    <div className="p-3 bg-slate-50 rounded-2xl">{icon}</div>
    <span className="font-bold text-slate-800 text-sm">{title}</span>
  </div>
);

export default HeroSection;
