import { setSingleCompany } from "@/redux/companySlice";
import { setAllJobs } from "@/redux/jobSlice";
import { COMPANY_API_END_POINT, JOB_API_END_POINT } from "@/utils/Constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const UseGetCompamyById = (companyID) => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchSingleCompany= async () => {
      try {
        const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyID}`, {
          withCredentials: true
        });
        if (res?.data?.success) {
          dispatch(setSingleCompany(res?.data?.company));
        }
      } catch (error) {
        console.log("error", error);
      }
    };
    fetchSingleCompany();
  }, [companyID, dispatch]);
};

export default UseGetCompamyById;
