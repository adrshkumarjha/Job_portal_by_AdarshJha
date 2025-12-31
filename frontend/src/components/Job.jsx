import React from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Bookmark, MapPin, Briefcase, Clock, DollarSign } from "lucide-react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const Job = ({ job }) => {
  const navigate = useNavigate();

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    const days = Math.floor(timeDifference / (1000 * 24 * 60 * 60));
    return days === 0 ? "Today" : `${days}d ago`;
  };

  return (
    <div className="group p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100/40 transition-all duration-300 relative overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50 px-3 py-1 rounded-full">
          <Clock className="w-3 h-3" />
          {daysAgoFunction(job?.createdAt)}
        </div>
        <Button
          variant="ghost"
          className="rounded-full hover:bg-indigo-50 hover:text-indigo-600"
          size="icon"
        >
          <Bookmark className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="p-1 rounded-2xl bg-slate-50 border border-slate-100 group-hover:border-indigo-100 transition-colors">
          <Avatar className="h-14 w-14 rounded-xl">
            <AvatarImage src={job?.company?.logo} />
            <AvatarFallback className="bg-indigo-600 text-white font-bold">
              {job?.company?.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>
        </div>
        <div>
          <h2 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-lg">
            {job?.company?.name}
          </h2>
          <div className="flex items-center gap-1 text-slate-500 text-sm font-medium">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            {job?.location}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h1 className="text-xl font-black text-slate-900 mb-2 leading-tight">
          {job?.title}
        </h1>
        <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed">
          {job?.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-none px-3 py-1 font-bold">
          {job?.position} Roles
        </Badge>
        <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-none px-3 py-1 font-bold">
          {job?.jobType || "Full-Time"}
        </Badge>
        <Badge className="bg-amber-50 text-amber-700 hover:bg-amber-100 border-none px-3 py-1 font-bold">
          {job?.salary} LPA
        </Badge>
      </div>

      <div className="flex items-center gap-3">
        <motion.div
          whileHover={anim.btnHover}
          whileTap={anim.btnTap}
          className="flex-1"
        >
          <Button
            onClick={() => navigate(`/jobs/description/${job?._id}`)}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-xl shadow-lg shadow-slate-200"
          >
            View Details
          </Button>
        </motion.div>
        <motion.div whileHover={anim.btnHover} whileTap={anim.btnTap}>
          <Button
            variant="outline"
            className="border-slate-200 hover:border-indigo-600 hover:text-indigo-600 font-bold py-5 px-6 rounded-xl"
          >
            Save
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Job;
