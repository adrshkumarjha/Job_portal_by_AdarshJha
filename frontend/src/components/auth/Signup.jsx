import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/Constant";
import { toast } from "sonner";
import { Loader2, UserPlus, Image as ImageIcon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((store) => store.auth);

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleChangeForFile = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.role) return toast.error("Please select a role");

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) formData.append("file", input.file);

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#FBFCFD] overflow-hidden">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-50/50 via-transparent to-transparent -z-10" />

        <motion.div
          variants={anim.slideIn}
          initial="hidden"
          animate="visible"
          className="w-full max-w-2xl bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-slate-200/40 overflow-hidden"
        >
          <div className="bg-slate-900 py-5 px-8 text-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-indigo-500/20 rounded-xl">
                <UserPlus className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight">
                  Create Account
                </h1>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  Join the 2025 Portal
                </p>
              </div>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                Platform
              </p>
              <p className="text-xs font-bold text-indigo-400">v2.0.25</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                  Full Name
                </Label>
                <Input
                  type="text"
                  placeholder="Enter full name"
                  name="fullname"
                  value={input.fullname}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 text-sm font-semibold"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                  Email Address
                </Label>
                <Input
                  type="email"
                  placeholder="Enter email address"
                  name="email"
                  value={input.email}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 text-sm font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                  Phone
                </Label>
                <Input
                  type="number"
                  placeholder="Enter phone number"
                  name="phoneNumber"
                  value={input.phoneNumber}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 text-sm font-semibold"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                  Password
                </Label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  name="password"
                  value={input.password}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 text-sm font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 items-end">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                  Join As
                </Label>
                <div className="flex gap-3">
                  {["student", "recruiter"].map((r) => (
                    <label
                      key={r}
                      className={`flex-1 flex items-center justify-center py-2.5 rounded-xl border-2 cursor-pointer transition-all text-[11px] font-black uppercase tracking-wider ${
                        input.role === r
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : "border-slate-100 bg-slate-50 text-slate-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={r}
                        checked={input.role === r}
                        onChange={handleChange}
                        className="hidden"
                      />
                      {r}
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800 flex items-center gap-2">
                  <ImageIcon className="w-3 h-3" /> Profile Photo
                </Label>
                <Input
                  accept="image/*"
                  type="file"
                  onChange={handleChangeForFile}
                  className="rounded-xl border-dashed border-2 border-slate-200 bg-slate-50/50 h-11 pt-2.5 text-[10px] font-bold text-slate-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-2">
              <motion.div whileHover={anim.btnHover} whileTap={anim.btnTap}>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg shadow-xl shadow-indigo-100 transition-all"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </motion.div>
            </div>

            <p className="text-center text-[12px] text-slate-500 font-medium">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-indigo-600 font-black hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
