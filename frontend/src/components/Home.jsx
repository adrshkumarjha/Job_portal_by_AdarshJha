import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import HeroSection from "./HeroSection";
import CategoryCarousel from "./CategoryCarousel";
import LatestJobs from "./LatestJobs";
import Footer from "./Footer";
import UseGetAllJobs from "@/hooks/UseGetAllJobs";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const Home = () => {
  UseGetAllJobs();
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    if (user && user.role === "recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);

  return (
    <motion.div
      variants={anim.pageVariants}
      initial="hidden"
      animate="visible"
      className="bg-slate-50/30 min-h-screen"
    >
      <Navbar />

      <motion.div
        variants={anim.sectionVariants}
        custom={0.2}
        initial="hidden"
        animate="visible"
      >
        <HeroSection />
      </motion.div>

      <motion.div
        variants={anim.scrollRevealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <CategoryCarousel />
      </motion.div>

      <motion.div
        variants={anim.scrollRevealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <LatestJobs />
      </motion.div>

      <Footer />
    </motion.div>
  );
};

export default Home;
