import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/Constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2, LogIn } from "lucide-react";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const { loading } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.role) return toast.error("Please select a role");

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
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
          className="w-full max-w-xl bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-slate-200/40 overflow-hidden"
        >
          <div className="bg-slate-900 py-5 px-8 text-white flex items-center gap-4">
            <div className="p-2 bg-indigo-500/20 rounded-xl">
              <LogIn className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight">
                Welcome Back
              </h1>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                Login to continue
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                Email Address
              </Label>
              <Input
                type="email"
                name="email"
                value={input.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="rounded-xl border-slate-100 bg-slate-50/50 h-11 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                Password
              </Label>
              <Input
                type="password"
                name="password"
                value={input.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="rounded-xl border-slate-100 bg-slate-50/50 h-11 text-sm font-semibold"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                Login As
              </Label>
              <div className="flex gap-3">
                {["student", "recruiter"].map((r) => (
                  <label
                    key={r}
                    className={`flex-1 py-2.5 rounded-xl border-2 text-center cursor-pointer transition-all text-[11px] font-black uppercase tracking-wider ${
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

            <motion.div whileHover={anim.btnHover} whileTap={anim.btnTap}>
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg shadow-xl shadow-indigo-100"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                ) : (
                  "Login"
                )}
              </Button>
            </motion.div>

            <p className="text-center text-[12px] text-slate-500 font-medium">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-indigo-600 font-black hover:underline"
              >
                Create one
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
