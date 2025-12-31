import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/Constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  Loader2,
  Briefcase,
  MapPin,
  IndianRupee,
  Layers,
  Users,
  BookOpen,
  ArrowLeft,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";

const PostJob = () => {
  const { companies } = useSelector((store) => store.company);
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: 0,
    company: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const selectChangeHandler = (value) => {
    const selectedCompany = companies.find(
      (company) => company?.companyName.toLowerCase() === value
    );
    setInput({ ...input, company: selectedCompany?._id });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.company) return toast.error("Please select a company");
    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_END_POINT}/post`, input, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      if (res?.data?.success) {
        toast.success(res?.data?.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-[#f1f5f9] overflow-hidden flex flex-col">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 flex items-center justify-center p-4"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-7xl h-full max-h-[620px] shadow-2xl rounded-[1.5rem] border border-gray-200 overflow-hidden flex flex-col"
        >
          <div className="bg-slate-900 px-6 py-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                className="h-8 w-8 p-0 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
                onClick={() => navigate("/admin/jobs")}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <h1 className="text-base font-bold tracking-tight flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-400" /> Job Editor
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                New Posting
              </span>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-100 p-px">
            <div className="bg-white p-6 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                  Job Title
                </Label>
                <Input
                  name="title"
                  value={input.title}
                  onChange={handleChange}
                  placeholder="Software Engineer"
                  className="h-9 text-sm rounded-lg"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                  Job Description
                </Label>
                <textarea
                  name="description"
                  value={input.description}
                  onChange={handleChange}
                  className="w-full h-32 p-3 text-sm border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-slate-50/50"
                  placeholder="Describe the role..."
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                  Requirements
                </Label>
                <Input
                  name="requirements"
                  value={input.requirements}
                  onChange={handleChange}
                  placeholder="React, Node, etc."
                  className="h-9 text-sm"
                />
              </div>
            </div>

            <div className="bg-white p-6 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                  Salary Package (LPA)
                </Label>
                <div className="relative">
                  <IndianRupee className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-blue-500" />
                  <Input
                    name="salary"
                    value={input.salary}
                    onChange={handleChange}
                    className="pl-8 h-9 text-sm"
                    placeholder="e.g. 12"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                  Work Location
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-blue-500" />
                  <Input
                    name="location"
                    value={input.location}
                    onChange={handleChange}
                    className="pl-8 h-9 text-sm"
                    placeholder="Remote / City"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                    Experience in years
                  </Label>
                  <Input
                    name="experience"
                    value={input.experience}
                    onChange={handleChange}
                    placeholder="2"
                    className="h-9 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                    Vacancies
                  </Label>
                  <Input
                    type="number"
                    name="position"
                    value={input.position}
                    onChange={handleChange}
                    className="h-9 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-1.5 pt-2">
                <Label className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                  Contract Type
                </Label>
                <Input
                  name="jobType"
                  value={input.jobType}
                  onChange={handleChange}
                  placeholder="Full-time / Part-time"
                  className="h-9 text-sm"
                />
              </div>
            </div>

            <div className="bg-slate-50 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="bg-blue-600/10 p-4 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2">
                    <Building2 className="w-4 h-4" /> Final Step
                  </div>
                  <p className="text-[11px] text-blue-600/80 leading-relaxed">
                    Select the registered company you are hiring for. You can
                    create multiple jobs for the same company.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="text-[11px] font-black text-slate-500 uppercase">
                    Select Organization
                  </Label>
                  {companies?.length > 0 ? (
                    <Select onValueChange={selectChangeHandler}>
                      <SelectTrigger className="w-full h-11 rounded-xl bg-white border-slate-200 shadow-sm font-semibold">
                        <SelectValue placeholder="Choose Company" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {companies.map((company) => (
                          <SelectItem
                            key={company._id}
                            value={company?.companyName?.toLowerCase()}
                          >
                            {company?.companyName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-[10px] text-red-600 font-bold">
                      No companies found. Please register one first.
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-slate-200">
                <Button
                  type="submit"
                  disabled={loading || companies.length === 0}
                  className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100 font-bold transition-all active:scale-95"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Publish Listing"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => navigate("/admin/jobs")}
                  className="w-full h-10 text-slate-400 hover:text-slate-600 hover:bg-transparent"
                >
                  Discard Draft
                </Button>
              </div>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PostJob;
