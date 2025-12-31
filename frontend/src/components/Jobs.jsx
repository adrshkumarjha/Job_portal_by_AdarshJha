import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import Footer from "./Footer";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import * as anim from "@/utils/animations";
import { SearchX } from "lucide-react";

const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const [filterJob, setFilterJob] = useState(allJobs);

  useEffect(() => {
    if (searchedQuery) {
      const filteredJobs = allJobs.filter((job) => {
        return (
          job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.location.toLowerCase().includes(searchedQuery.toLowerCase())
        );
      });
      setFilterJob(filteredJobs);
    } else {
      setFilterJob(allJobs);
    }
  }, [allJobs, searchedQuery]);

  return (
    <div className="bg-[#FCFCFD] min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-1/4">
            <FilterCard />
          </div>

          <div className="flex-1">
            {filterJob.length <= 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-[50vh] flex flex-col items-center justify-center text-center bg-white rounded-[2rem] border border-slate-100 shadow-sm"
              >
                <div className="p-6 bg-slate-50 rounded-full mb-6">
                  <SearchX className="w-12 h-12 text-slate-300" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">
                  No Matching Jobs
                </h2>
                <p className="text-slate-500 max-w-xs font-medium leading-relaxed">
                  We couldn't find any positions matching your current filters.
                  Try resetting or adjusting your search.
                </p>
              </motion.div>
            ) : (
              <div className="h-[82vh] overflow-y-auto pr-4 scrollbar-hide">
                <motion.div
                  variants={anim.staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 xl:grid-cols-2 gap-6"
                >
                  <AnimatePresence mode="popLayout">
                    {filterJob.map((job) => (
                      <motion.div
                        layout
                        key={job?._id}
                        variants={anim.slideUp}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Job job={job} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Jobs;
