import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/Constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";
import {
  Briefcase,
  MapPin,
  Calendar,
  Users,
  IndianRupee,
  Layers,
  CheckCircle2,
} from "lucide-react";
import Navbar from "./shared/Navbar";

const JobDescription = () => {
  const params = useParams();
  const jobId = params.id;
  const dispatch = useDispatch();

  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);

  const isInitiallyApplied =
    singleJob?.application?.some((app) => app.applicant === user?._id) || false;

  const [isApplied, setIsApplied] = useState(isInitiallyApplied);

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });
        if (res?.data?.success) {
          dispatch(setSingleJob(res.data.job));
          setIsApplied(
            res.data.job.application.some((app) => app.applicant === user?._id)
          );
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob();
  }, [jobId, dispatch, user?._id]);

  const applyJobHandler = async () => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        {},
        { withCredentials: true }
      );
      if (res?.data?.success) {
        setIsApplied(true);
        const updatedJob = {
          ...singleJob,
          application: [...singleJob.application, { applicant: user?._id }],
        };
        dispatch(setSingleJob(updatedJob));
        toast.success(res?.data?.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  if (!singleJob)
    return (
      <div className="text-center py-20 font-bold text-slate-400">
        Loading Job Details...
      </div>
    );

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={anim.pageVariants}
      className="bg-[#FBFCFD] min-h-screen pb-20"
    >
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              variants={anim.slideIn}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-100/50"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                    {singleJob?.title}
                  </h1>
                  <div className="flex flex-wrap gap-3">
                    <Badge className="bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full font-bold border-none">
                      {singleJob?.position} Roles
                    </Badge>
                    <Badge className="bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full font-bold border-none">
                      {singleJob?.jobType}
                    </Badge>
                    <Badge className="bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full font-bold border-none">
                      {singleJob?.salary} LPA
                    </Badge>
                  </div>
                </div>

                <motion.div
                  whileHover={!isApplied ? anim.btnHover : {}}
                  whileTap={!isApplied ? anim.btnTap : {}}
                >
                  <Button
                    onClick={isApplied ? null : applyJobHandler}
                    disabled={isApplied}
                    className={`h-16 px-10 rounded-2xl text-lg font-black transition-all ${
                      isApplied
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-100"
                    }`}
                  >
                    {isApplied ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" /> Applied
                      </span>
                    ) : (
                      "Apply Now"
                    )}
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              variants={anim.slideUp}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm min-h-[400px]"
            >
              <h2 className="text-2xl font-black text-slate-900 mb-6 border-b border-slate-50 pb-4">
                About the Role
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium whitespace-pre-line text-lg">
                {singleJob?.description}
              </p>
            </motion.div>
          </div>

          <motion.div
            variants={anim.staggerContainer}
            className="lg:col-span-3 space-y-4"
          >
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 px-2">
              Job Overview
            </h3>
            <InfoCard
              icon={<Briefcase className="w-5 h-5" />}
              label="Category"
              value={singleJob?.title}
            />
            <InfoCard
              icon={<MapPin className="w-5 h-5" />}
              label="Location"
              value={singleJob?.location}
            />
            <InfoCard
              icon={<Layers className="w-5 h-5" />}
              label="Exp Level"
              value={`${singleJob?.experience} Years`}
            />
            <InfoCard
              icon={<IndianRupee className="w-5 h-5" />}
              label="Compensation"
              value={`${singleJob?.salary} LPA`}
            />
            <InfoCard
              icon={<Users className="w-5 h-5" />}
              label="Applicants"
              value={singleJob?.application?.length}
            />
            <InfoCard
              icon={<Calendar className="w-5 h-5" />}
              label="Posted On"
              value={singleJob?.createdAt?.split("T")[0]}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const InfoCard = ({ icon, label, value }) => (
  <motion.div
    variants={anim.popIn}
    className="bg-white p-5 rounded-3xl border border-slate-100 flex items-center gap-4 hover:border-indigo-100 transition-all shadow-sm group"
  >
    <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
      {icon}
    </div>
    <div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
        {label}
      </p>
      <p className="text-slate-900 font-black truncate w-40 lg:w-32 xl:w-40">
        {value}
      </p>
    </div>
  </motion.div>
);

export default JobDescription;
