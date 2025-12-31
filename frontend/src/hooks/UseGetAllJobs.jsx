import { setAllJobs } from "@/redux/jobSlice";
import { JOB_API_END_POINT } from "@/utils/Constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const UseGetAllJobs = () => {
  const dispatch = useDispatch();
  const {searchedQuery} = useSelector(store=>store.job);

  useEffect(() => {
    const fetchAllJobs = async () => {
      // debugger
      try {
        // const res = await axios.get(`${JOB_API_END_POINT}/getallJobs`, {
        // const res = await axios.get(`${JOB_API_END_POINT}/getallJobs?keyword=${searchedQuery}`, {
        //   withCredentials: true
        // });
         const res = await axios.get(`${JOB_API_END_POINT}/getallJobs?keyword=${searchedQuery}`, {
          withCredentials: true
        });
        // console.log("qqqqqqqqq",res)
        if (res?.data?.success) {
          dispatch(setAllJobs(res?.data?.jobs));
        }
      } catch (error) {
        console.log("error", error);
      }
    };
    fetchAllJobs();
  }, [searchedQuery, dispatch]);
};

export default UseGetAllJobs;
