import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import { motion } from "framer-motion";
import * as anim from "@/utils/animations";

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { allJobs } = useSelector((store) => store.job);

  const categories = [...new Set(allJobs?.map((j) => j.title))].filter(Boolean);

  const searchJobHandler = (item) => {
    dispatch(setSearchedQuery(item));
    navigate("/browse");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 my-32">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Popular <span className="text-indigo-600">Categories</span>
        </h2>
        <p className="text-slate-500 font-semibold mt-2">
          Discover roles tailored to your expertise
        </p>
      </div>

      <Carousel className="w-full max-w-5xl mx-auto">
        <CarouselContent
          className={`-ml-4 flex ${
            categories.length <= 3 ? "justify-center" : ""
          }`}
        >
          {categories.length > 0 ? (
            categories.map((item, index) => (
              <CarouselItem key={index} className="pl-4 basis-auto">
                <motion.div whileHover={anim.btnHover} whileTap={anim.btnTap}>
                  <Button
                    onClick={() => searchJobHandler(item)}
                    variant="outline"
                    className="rounded-full px-8 py-6 border-slate-200 hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 transition-all font-bold shadow-sm"
                  >
                    {item}
                  </Button>
                </motion.div>
              </CarouselItem>
            ))
          ) : (
            <div className="py-10 text-slate-400 font-medium italic">
              Available categories will sync here automatically...
            </div>
          )}
        </CarouselContent>

        {categories.length > 4 && (
          <>
            <CarouselPrevious className="-left-12 border-slate-200 bg-white shadow-sm" />
            <CarouselNext className="-right-12 border-slate-200 bg-white shadow-sm" />
          </>
        )}
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
