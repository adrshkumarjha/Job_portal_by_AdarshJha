import React from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job);

  return (
    <div className="max-w-7xl mx-auto px-4 my-32">
      <div className="mb-12">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">
          Latest <span className="text-indigo-600">Opportunities</span>
        </h2>
        <p className="text-slate-500 mt-2 font-medium">
          Explore hand-picked roles from top-tier companies.
        </p>
      </div>

      <motion.div
        variants={anim.staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {allJobs?.length <= 0 ? (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500 font-bold text-lg">
              No job openings found today.
            </p>
          </div>
        ) : (
          allJobs?.slice(0, 6).map((job) => (
            <motion.div
              key={job._id}
              variants={anim.slideUp}
              className="hover-lift"
            >
              <LatestJobCards job={job} />
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
};
export default LatestJobs;
