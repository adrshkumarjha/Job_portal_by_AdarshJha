import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail, Pen, FileText, Briefcase, Award } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "@radix-ui/react-label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfiledialog from "./UpdateProfiledialog";
import { useSelector } from "react-redux";
import UseGetAppliedJobs from "@/hooks/UseGetAppliedJobs";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const Profile = () => {
  UseGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={anim.pageVariants}
      className="bg-[#FBFCFD] min-h-screen pb-20"
    >
      <Navbar />

      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-xl shadow-slate-200/50 my-10 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-indigo-600 to-violet-600 w-full" />

          <div className="p-8 -mt-16">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
                <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
                  <AvatarImage src={user?.profile?.profilePhoto} />
                  <AvatarFallback className="bg-indigo-100 text-indigo-700 font-bold text-2xl">
                    {user?.fullname?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left pb-2">
                  <h1 className="font-black text-3xl text-slate-900 tracking-tight">
                    {user?.fullname}
                  </h1>
                  <p className="text-slate-500 font-medium max-w-md">
                    {user?.profile?.bio || "No bio added yet."}
                  </p>
                </div>
              </div>

              <motion.div whileHover={anim.btnHover} whileTap={anim.btnTap}>
                <Button
                  onClick={() => setOpen(true)}
                  variant="outline"
                  className="rounded-xl border-slate-200 font-bold gap-2"
                >
                  <Pen className="w-4 h-4" /> Edit Profile
                </Button>
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-12">
              <div className="space-y-4">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Contact className="w-3 h-3" /> Contact Information
                </h2>
                <div className="bg-slate-50 p-4 rounded-2xl space-y-3">
                  <div className="flex items-center gap-3 text-slate-700 font-semibold">
                    <Mail className="w-4 h-4 text-indigo-500" />
                    <span>{user?.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 font-semibold">
                    <Contact className="w-4 h-4 text-indigo-500" />
                    <span>{user?.phoneNumber || "Not Provided"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <FileText className="w-3 h-3" /> Professional Resume
                </h2>
                <div className="bg-slate-50 p-4 rounded-2xl border border-dashed border-slate-200 h-[88px] flex items-center">
                  {user?.profile?.resume ? (
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={user?.profile?.resume}
                      className="flex items-center gap-3 text-indigo-600 font-bold hover:underline"
                    >
                      <FileText className="w-5 h-5" />
                      <span className="truncate w-48">
                        {user?.profile?.resumeOriginalName}
                      </span>
                    </a>
                  ) : (
                    <span className="text-slate-400 font-medium">
                      No resume uploaded
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-10 space-y-4">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Award className="w-3 h-3" /> Expertise & Skills
              </h2>
              <motion.div
                variants={anim.staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-2"
              >
                {user?.profile?.skills?.length !== 0 ? (
                  user?.profile?.skills.map((item, index) => (
                    <motion.div key={index} variants={anim.popIn}>
                      <Badge className="bg-indigo-50 text-indigo-700 border-none px-4 py-1.5 rounded-lg font-bold text-sm">
                        {item}
                      </Badge>
                    </motion.div>
                  ))
                ) : (
                  <span className="text-slate-400 italic">
                    No skills listed
                  </span>
                )}
              </motion.div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Briefcase className="w-5 h-5 text-emerald-600" />
            </div>
            <h1 className="font-black text-2xl text-slate-900 tracking-tight">
              Applied Jobs
            </h1>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-50">
            <AppliedJobTable />
          </div>
        </div>
      </div>

      <UpdateProfiledialog open={open} setOpen={setOpen} />
    </motion.div>
  );
};

export default Profile;
