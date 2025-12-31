import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {
  Edit2,
  Eye,
  MoreHorizontal,
  Calendar,
  Building2,
  Briefcase,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import UseGetAllAdminJobs from "@/hooks/UseGetAllAdminJobs";
import { motion, AnimatePresence } from "framer-motion";

const AdminJobsTable = () => {
  UseGetAllAdminJobs();
  const { allAdminJobs, searchJobByText } = useSelector((store) => store.job);
  const [filterJobs, setFilterJobs] = useState(allAdminJobs);
  const navigate = useNavigate();

  useEffect(() => {
    const filteredJobs = allAdminJobs?.filter((job) => {
      if (!searchJobByText) return true;
      return (
        job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
        job?.company?.companyName
          ?.toLowerCase()
          .includes(searchJobByText.toLowerCase())
      );
    });
    setFilterJobs(filteredJobs);
  }, [allAdminJobs, searchJobByText]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableCaption className="pb-4">
          A list of your recent posted jobs
        </TableCaption>
        <TableHeader className="bg-gray-50/50">
          <TableRow>
            <TableHead>
              <Building2 className="inline w-4 h-4 mr-2" />
              Company Name
            </TableHead>
            <TableHead>
              <Briefcase className="inline w-4 h-4 mr-2" />
              Role
            </TableHead>
            <TableHead>
              <Calendar className="inline w-4 h-4 mr-2" />
              Date
            </TableHead>

            <TableHead className="text-center">Applicants</TableHead>

            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence>
            {filterJobs?.length <= 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-32 text-center text-gray-500"
                >
                  No jobs found
                </TableCell>
              </TableRow>
            ) : (
              filterJobs?.map((job, index) => (
                <motion.tr
                  key={job._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-blue-50/30 transition-colors border-b last:border-0"
                >
                  <TableCell className="font-semibold text-gray-800">
                    {job?.company?.companyName}
                  </TableCell>
                  <TableCell className="text-gray-600">{job?.title}</TableCell>
                  <TableCell className="text-gray-500 text-sm">
                    {job?.createdAt?.split("T")}
                  </TableCell>

                  <TableCell className="text-center">
                    <div
                      onClick={() =>
                        navigate(`/admin/jobs/${job?._id}/applicants`)
                      }
                      className="flex items-center justify-center gap-1 cursor-pointer text-blue-600 hover:text-blue-800"
                      title="View Applicants"
                    >
                      <Eye className="w-5 h-5" />
                      {/* <sup
                        style={{
                          fontSize: "0.65em",
                          top: "-0.7em",
                          color: "inherit",
                        }}
                        className="font-bold"
                      >
                        {job?.applicants?.length || 0}
                      </sup> */}
                    </div>
                  </TableCell>

                  <TableCell className="text-right">
                    <Popover>
                      <PopoverTrigger className="p-2 hover:bg-gray-100 rounded-full transition-all">
                        <MoreHorizontal className="text-gray-400" />
                      </PopoverTrigger>
                      <PopoverContent className="w-40 p-2 rounded-xl shadow-xl bg-white border border-gray-100">
                        <div
                          onClick={() =>
                            navigate(`/admin/companies/${job?.company?._id}`)
                          }
                          className="flex items-center gap-3 p-2 cursor-pointer hover:bg-blue-50 text-gray-700 rounded-lg transition-all text-sm mb-1"
                        >
                          <Edit2 className="w-4 h-4 text-blue-500" />
                          <span>Edit Company</span>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </motion.tr>
              ))
            )}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;
