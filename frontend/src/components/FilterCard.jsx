import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { motion, AnimatePresence } from "framer-motion";
import * as anim from "@/utils/animations";
import { Filter, XCircle } from "lucide-react";

const filterData = [
  {
    filterType: "Location",
    array: ["Noida", "Kolkata", "Delhi", "Bangalore", "Chennai", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: [
      "Frontend Developer",
      "DevOps",
      "Fullstack",
      "UX Designer",
      "Backend",
      "Architect",
    ],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "42 lakh", "1lakh to 50 lakh"],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue, dispatch]);

  const clearFilter = () => {
    setSelectedValue("");
    dispatch(setSearchedQuery(""));
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={anim.slideIn}
      className="w-full bg-white p-6 rounded-[2rem] border border-slate-100 shadow-2xl shadow-slate-200/50"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-600 rounded-xl">
            <Filter className="w-4 h-4 text-white" />
          </div>
          <h1 className="font-black text-xl text-slate-900 tracking-tight">
            Filter
          </h1>
        </div>

        <AnimatePresence>
          {selectedValue && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={clearFilter}
              className="flex items-center gap-1 text-xs font-bold text-red-500 hover:text-red-600 bg-red-50 px-3 py-1.5 rounded-full transition-colors"
            >
              <XCircle className="w-3.5 h-3.5" />
              Clear
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <RadioGroup
        value={selectedValue}
        onValueChange={changeHandler}
        className="space-y-8"
      >
        {filterData.map((data, index) => (
          <div key={index} className="space-y-4">
            <h2 className="font-bold text-xs uppercase tracking-[0.15em] text-slate-400">
              {data.filterType}
            </h2>
            <motion.div
              variants={anim.staggerContainer}
              className="flex flex-wrap gap-2"
            >
              {data.array.map((item, idx) => {
                const itemId = `id${index}-${idx}`;
                const isSelected = selectedValue === item;

                return (
                  <div key={itemId} className="flex items-center">
                    <RadioGroupItem
                      value={item}
                      id={itemId}
                      className="hidden"
                    />
                    <Label
                      htmlFor={itemId}
                      className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-all border ${
                        isSelected
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200"
                          : "bg-white border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/50"
                      }`}
                    >
                      {item}
                    </Label>
                  </div>
                );
              })}
            </motion.div>
          </div>
        ))}
      </RadioGroup>
    </motion.div>
  );
};

export default FilterCard;
