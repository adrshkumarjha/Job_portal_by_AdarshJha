import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";
import { Building2, MapPin, Calendar } from "lucide-react";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`jobs/description/${job._id}`);
  };

  return (
    <motion.div
      whileHover={anim.cardHover}
      onClick={handleClick}
      className="group relative p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 cursor-pointer transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:border-indigo-100 transition-colors">
            <Building2 className="w-5 h-5 text-slate-400 group-hover:text-indigo-600" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
              {job?.company?.name}
            </h2>
            <div className="flex items-center gap-1 text-slate-400 text-xs">
              <MapPin className="w-3 h-3" />
              <span>{job?.location || "Remote"}</span>
            </div>
          </div>
        </div>
        <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100 transition-colors">
          Active
        </Badge>
      </div>

      <div className="space-y-2">
        <h1 className="text-xl font-black text-slate-900 leading-tight">
          {job?.title}
        </h1>
        <p className="text-sm text-slate-500 line-clamp-2 font-medium">
          {job?.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-slate-50">
        <Badge
          variant="secondary"
          className="bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded-lg"
        >
          {job?.position} Positions
        </Badge>
        <Badge
          variant="secondary"
          className="bg-amber-50 text-amber-700 font-bold px-3 py-1 rounded-lg"
        >
          {job?.JobType}
        </Badge>
        <Badge
          variant="secondary"
          className="bg-violet-50 text-violet-700 font-bold px-3 py-1 rounded-lg"
        >
          {job?.salary} LPA
        </Badge>
      </div>

      <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-slate-900/5 group-hover:ring-indigo-600/20 transition-all pointer-events-none" />
    </motion.div>
  );
};

export default LatestJobCards;
