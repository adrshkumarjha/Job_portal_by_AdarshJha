import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";
import { Calendar, Building2, Briefcase } from "lucide-react";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);

  return (
    <div className="bg-white rounded-2xl overflow-hidden">
      <Table>
        <TableCaption className="pb-4 text-slate-400 font-medium italic">
          Overview of your career journey.
        </TableCaption>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="hover:bg-transparent border-slate-100">
            <TableHead className="font-bold text-slate-900 py-4">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Date
              </span>
            </TableHead>
            <TableHead className="font-bold text-slate-900">
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Role
              </span>
            </TableHead>
            <TableHead className="font-bold text-slate-900">
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4" /> Company
              </span>
            </TableHead>
            <TableHead className="text-right font-bold text-slate-900">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allAppliedJobs?.length <= 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center py-10 text-slate-400 font-bold text-lg"
              >
                You haven't applied to any jobs yet.
              </TableCell>
            </TableRow>
          ) : (
            allAppliedJobs.map((appliedJob) => (
              <TableRow
                key={appliedJob._id}
                className="group cursor-default hover:bg-indigo-50/30 transition-colors border-slate-50"
              >
                <TableCell className="font-semibold text-slate-600">
                  {appliedJob.createdAt.split("T")[0]}
                </TableCell>
                <TableCell className="font-black text-slate-900">
                  {appliedJob.job.title}
                </TableCell>
                <TableCell className="text-slate-600 font-medium">
                  {appliedJob.job.company.companyName}
                </TableCell>
                <TableCell className="text-right">
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={anim.popIn}
                  >
                    <Badge
                      className={`px-3 py-1 rounded-lg font-bold border-none capitalize ${
                        appliedJob?.status === "rejected"
                          ? "bg-red-50 text-red-600"
                          : appliedJob?.status === "pending"
                          ? "bg-slate-100 text-slate-500"
                          : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      {appliedJob?.status}
                    </Badge>
                  </motion.div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;
