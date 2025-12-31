import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import {
  ArrowLeft,
  Loader2,
  UploadCloud,
  Globe,
  MapPin,
  Building2,
  AlignLeft,
  ShieldCheck,
} from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/Constant";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import UseGetCompamyById from "@/hooks/UseGetCompamyById";
import { motion } from "framer-motion";

const CompanySetup = () => {
  const params = useParams();
  UseGetCompamyById(params.id);
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  const { singleCompany } = useSelector((store) => store.company);
  const [loading, setloading] = useState(false);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("companyName", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      setloading(true);
      const res = await axios.put(
        `${COMPANY_API_END_POINT}/update/${params.id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );
      if (res?.data?.success) {
        toast.success(res.data.message);
        navigate("/admin/companies");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    if (singleCompany) {
      setInput({
        name: singleCompany.companyName || "",
        description: singleCompany.description || "",
        website: singleCompany.website || "",
        location: singleCompany.location || "",
        file: null,
      });
      setPreview(singleCompany.logo || "");
    }
  }, [singleCompany]);

  return (
    <div className="min-h-screen bg-[#f1f5f9] overflow-hidden flex flex-col">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 flex items-center justify-center p-4 md:p-6"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-6xl shadow-2xl rounded-[1.5rem] border border-gray-200 overflow-hidden flex flex-col"
        >
          <div className="bg-slate-900 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                className="h-8 w-8 p-0 text-gray-400 hover:text-white hover:bg-white/10"
                onClick={() => navigate("/admin/companies")}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <h1 className="text-white font-bold text-sm tracking-tight flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                Company Profile Update
              </h1>
            </div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
              Step 2 of 2
            </div>
          </div>

          <div className="p-6 lg:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              <div className="md:col-span-3 flex flex-col">
                <Label className="text-[11px] font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                  Company Logo
                </Label>
                <div className="relative group flex-1 min-h-[160px]">
                  <div className="w-full h-full rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden transition-all group-hover:border-blue-500 group-hover:bg-blue-50/30">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-full object-contain p-3"
                      />
                    ) : (
                      <div className="text-center">
                        <UploadCloud className="w-8 h-8 text-slate-300 mx-auto mb-1" />
                        <span className="text-[9px] text-slate-400 font-bold uppercase">
                          Upload
                        </span>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    onChange={changeFileHandler}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    accept="image/*"
                  />
                </div>
              </div>

              <div className="md:col-span-4 space-y-4 border-r border-slate-100 pr-4">
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-bold text-slate-500 uppercase">
                    Brand Name
                  </Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-2.5 w-4 h-4 text-blue-500" />
                    <Input
                      name="name"
                      value={input.name}
                      onChange={changeEventHandler}
                      className="pl-9 h-10 text-sm border-slate-200 rounded-xl focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] font-bold text-slate-500 uppercase">
                    Website URL
                  </Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-2.5 w-4 h-4 text-blue-500" />
                    <Input
                      name="website"
                      value={input.website}
                      onChange={changeEventHandler}
                      className="pl-9 h-10 text-sm border-slate-200 rounded-xl"
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] font-bold text-slate-500 uppercase">
                    Headquarters
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-blue-500" />
                    <Input
                      name="location"
                      value={input.location}
                      onChange={changeEventHandler}
                      className="pl-9 h-10 text-sm border-slate-200 rounded-xl"
                      placeholder="City, Country"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col">
                <Label className="text-[11px] font-bold text-slate-500 uppercase mb-1.5 flex items-center gap-2">
                  <AlignLeft className="w-3 h-3" /> About Company
                </Label>
                <div className="flex-1">
                  <textarea
                    name="description"
                    value={input.description}
                    onChange={changeEventHandler}
                    className="w-full h-full min-h-[150px] p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none bg-slate-50/50 hover:bg-white transition-all"
                    placeholder="Brief description of your company culture and mission..."
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
              <p className="text-[11px] text-slate-400 italic">
                Your brand story helps candidates choose you over competitors.
              </p>
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => navigate("/admin/companies")}
                  className="h-10 px-6 rounded-xl text-slate-500 text-sm"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="h-10 px-10 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100 font-bold transition-all active:scale-95"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Save Profile"
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CompanySetup;
