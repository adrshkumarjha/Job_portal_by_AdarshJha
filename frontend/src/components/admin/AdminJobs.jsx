import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import UseGetAllAdminJobs from "@/hooks/UseGetAllAdminJobs";
import { useDispatch } from "react-redux";
import { setSearchJobByText } from "@/redux/jobSlice";
import AdminJobsTable from "./AdminJobsTable";
import { motion } from "framer-motion";
import { Search, Plus, Briefcase } from "lucide-react";

const AdminJobs = () => {
  UseGetAllAdminJobs();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [input, setInput] = useState("");

  useEffect(() => {
    dispatch(setSearchJobByText(""));
  }, []);

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input]);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto my-10 px-4"
      >
        <div className="bg-white/80 backdrop-blur-md border border-gray-200 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Job Postings</h1>
              <p className="text-gray-500">
                Manage all open positions across your companies
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                className="pl-10 bg-white border-gray-200 focus:ring-2 focus:ring-blue-500 rounded-xl"
                placeholder="Filter by role or company name"
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <Button
              onClick={() => navigate("/admin/jobs/create")}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 flex gap-2"
            >
              <Plus className="w-4 h-4" /> New Job
            </Button>
          </div>
        </div>

        <AdminJobsTable />
      </motion.div>
    </div>
  );
};

export default AdminJobs;
