import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Loader2,
  UserCircle2,
  Mail,
  Phone,
  BookOpen,
  Award,
  FileUp,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/Constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const UpdateProfiledialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    file: null,
  });

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          headers: { "Content-type": "multipart/form-data" },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
        setOpen(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-3xl rounded-[2.5rem] border-none shadow-2xl p-0 overflow-hidden">
        <DialogHeader className="bg-slate-900 p-6 text-white flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-xl">
              <UserCircle2 className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <DialogTitle className="text-xl font-black tracking-tight">
                Update Profile
              </DialogTitle>
              <p className="text-slate-400 text-xs mt-1">
                Keep your professional details up to date.
              </p>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
            {/* Left Column */}
            <div className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"
                >
                  <UserCircle2 className="w-3 h-3" /> Full Name
                </Label>
                <Input
                  id="name"
                  name="fullname"
                  value={input.fullname}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 font-semibold"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"
                >
                  <Mail className="w-3 h-3" /> Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  value={input.email}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 font-semibold"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="number"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"
                >
                  <Phone className="w-3 h-3" /> Phone Number
                </Label>
                <Input
                  id="number"
                  name="phoneNumber"
                  value={input.phoneNumber}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 font-semibold"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="bio"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"
                >
                  <BookOpen className="w-3 h-3" /> Professional Bio
                </Label>
                <Input
                  id="bio"
                  name="bio"
                  value={input.bio}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 font-semibold"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="skill"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"
                >
                  <Award className="w-3 h-3" /> Skills (Comma separated)
                </Label>
                <Input
                  id="skill"
                  name="skills"
                  value={input.skills}
                  onChange={handleChange}
                  placeholder="e.g. React, Node, Python"
                  className="rounded-xl border-slate-100 bg-slate-50/50 h-11 font-semibold"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="file"
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"
                >
                  <FileUp className="w-3 h-3" /> Update Resume (PDF)
                </Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="rounded-xl border-dashed border-2 border-slate-200 bg-slate-50/30 h-11 pt-1.5 cursor-pointer text-xs font-bold text-slate-500"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-8">
            <motion.div
              whileHover={anim.btnHover}
              whileTap={anim.btnTap}
              className="w-full flex justify-end"
            >
              <Button
                type="submit"
                disabled={loading}
                className="w-full md:w-48 h-12 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black shadow-xl shadow-indigo-100 transition-all"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                  </span>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </motion.div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfiledialog;
