// import React from "react";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { LogOut, User2 } from "lucide-react";
// // import Ad from "../../assets/Adimage.jpg";
// import { Link, Navigate, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import axios from "axios";
// import { USER_API_END_POINT } from "@/utils/Constant";
// import { setUser } from "@/redux/authSlice";
// import { toast } from "sonner";
// const Navbar = () => {
//   // const user = true;
//   const { user } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleClick = async () => {
//     try {
//       const res = await axios.get(`${USER_API_END_POINT}/logout`, {
//         withCredentials: true,
//       });
//       if (res.data.success) {
//         dispatch(setUser(null));
//         navigate("/");
//         toast.success(res.data.message);
//       }
//     } catch (error) {
//       console.log("error", error);
//       toast.error(error.response.data.message);
//     }
//   };
//   return (
//     <>
//       <div className="bg-white mt-3">
//         <div className="flex item-center justify-between mx-auto max-w-7xl h-16">
//           <div>
//             <h1 className="text-2xl font-bold ">
//               Job<span className="text-[#f83002]">Portal</span>
//             </h1>
//           </div>
//           <div className="flex item-center gap-12">
//             <ul className="flex font-medium item-center gap-5">
//               {user && user.role === "recruiter" ? (
//                 <>
//                   <li>
//                     <Link to={"/admin/companies"}>companies</Link>
//                   </li>
//                   <li>
//                     <Link to={"/admin/jobs"}>Jobs</Link>
//                   </li>
//                 </>
//               ) : (
//                 <>
//                   <li>
//                     <Link to={"/"}>Home</Link>
//                   </li>
//                   <li>
//                     <Link to={"/jobs"}>Job</Link>
//                   </li>
//                   <li>
//                     <Link to={"/browse"}>Browse</Link>
//                   </li>
//                 </>
//               )}
//             </ul>
//             {!user ? (
//               <div className="flex item-center gap-2">
//                 <Link to="/login">
//                   <Button variant="outline">Login</Button>
//                 </Link>
//                 <Link to="/signup">
//                   <Button className="bg-[#6A38C2] hover:bg-[#6A38C6]">
//                     Signup
//                   </Button>
//                 </Link>
//               </div>
//             ) : (
//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Avatar className="cursor-pointer">
//                     <AvatarImage
//                       //   src="https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o="
//                       src={user?.profile?.profilePhoto}
//                       alt="AD"
//                     />
//                     <AvatarFallback>AD</AvatarFallback>
//                   </Avatar>
//                 </PopoverTrigger>
//                 <PopoverContent className="">
//                   <div>
//                     <div className="flex gap-4 space-y-2">
//                       <Avatar className="cursor-pointer">
//                         <AvatarImage
//                           src={user?.profile?.profilePhoto}
//                           alt="AD"
//                         />
//                         <AvatarFallback>CN</AvatarFallback>
//                       </Avatar>
//                       <div>
//                         <h4 className="font-medium">{user.fullname}</h4>
//                         <p className="text-sm text-muted-foreground">
//                           {user?.profile?.bio}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="flex flex-col  text-gray-600">
//                     <div className="flex w-fit item-center gap-2 curson-pointer">
//                       {user && user.role === "student" && (
//                         <>
//                           <User2 />
//                           <Button variant="Link">
//                             <Link to="/profile">View profile</Link>
//                           </Button>
//                         </>
//                       )}
//                     </div>
//                     <div className="flex w-fit item-center gap-2 curson-pointer">
//                       <LogOut />
//                       <Button onClick={handleClick} variant="Link">
//                         Logout
//                       </Button>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;

import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, User2, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/Constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <motion.div
      variants={anim.navVariants}
      initial="hidden"
      animate="visible"
      className="glass-navbar sticky top-0 z-50"
    >
      <div className="flex items-center justify-between mx-auto max-w-7xl h-20 px-4">
        <motion.div whileHover={anim.btnHover}>
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            Job<span className="text-indigo-600">Portal</span>
          </Link>
        </motion.div>

        <div className="flex items-center gap-10">
          <motion.ul
            variants={anim.staggerContainer}
            className="hidden md:flex font-medium items-center gap-7 text-gray-600"
          >
            {user?.role === "recruiter" ? (
              <>
                <NavLink to="/admin/companies" label="Companies" />
                <NavLink to="/admin/jobs" label="Jobs" />
              </>
            ) : (
              <>
                <NavLink to="/" label="Home" />
                <NavLink to="/jobs" label="Jobs" />
                <NavLink to="/browse" label="Browse" />
              </>
            )}
          </motion.ul>

          {!user ? (
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <motion.div whileHover={anim.btnHover} whileTap={anim.btnTap}>
                <Link to="/signup">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-md">
                    Signup
                  </Button>
                </Link>
              </motion.div>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <motion.div
                  whileHover={anim.btnHover}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <Avatar className="h-10 w-10 border-2 border-indigo-50 transition-all group-hover:border-indigo-200">
                    <AvatarImage src={user?.profile?.profilePhoto} />
                    <AvatarFallback className="bg-indigo-100 text-indigo-700">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-indigo-600" />
                </motion.div>
              </PopoverTrigger>
              <PopoverContent className="w-64 mt-2 p-4 shadow-xl rounded-xl border-gray-100">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-gray-50">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={user?.profile?.profilePhoto} />
                    </Avatar>
                    <div className="overflow-hidden">
                      <p className="font-bold text-gray-900 leading-none truncate">
                        {user.fullname}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 truncate">
                        {user?.profile?.bio}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    {user?.role === "student" && (
                      <Link to="/profile">
                        <Button
                          variant="ghost"
                          className="w-full justify-start gap-3 hover:text-indigo-600 hover:bg-indigo-50"
                        >
                          <User2 className="w-4 h-4" /> View Profile
                        </Button>
                      </Link>
                    )}
                    <Button
                      onClick={handleLogout}
                      variant="ghost"
                      className="w-full justify-start gap-3 text-red-500 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const NavLink = ({ to, label }) => (
  <motion.li variants={anim.navLinkVariants}>
    <Link to={to} className="nav-underline transition-colors font-medium">
      {label}
    </Link>
  </motion.li>
);

export default Navbar;
