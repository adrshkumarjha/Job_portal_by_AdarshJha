import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { COMPANY_API_END_POINT } from "@/utils/Constant";
import { setSingleCompany } from "@/redux/companySlice";

const CompaniesCreate = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");

  const dispatch = useDispatch();
  const registerNewCompany = async (e) => {
    e.preventDefault();
    const payload = { companyName: companyName };
    try {
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/register`,
        payload,
        {
          headers: {
            "content-type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res?.data?.success) {
        // dispatch(setSingleCompany(res.data.company));
        dispatch(setSingleCompany(res.data.company));
        toast.success(res?.data?.message);
        console.log("companyNamdddddddddde",companyName)
        setCompanyName(" "); 
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log("error", error);
    }
  };
  return (
    <>
      <div>
        <Navbar />
        <div className="max-w-4xl mx-auto ">
         <form onSubmit={registerNewCompany }>
             <div className="my-10">
            <h1 className="font-bold text-2xl">Your Company Name</h1>
            <p className="text-gray-500">
              What would you like to give your company name you can change it
              later
            </p>
          </div>
          <Label>Company Name</Label>
          <Input
            type="text"
            className="my-2"
            value={companyName}
            placeholder="JobHunt, Microsoft, etc..."
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <div className="flex items-center gap-2 my-10">
            <Button
              variant="outline"
              onClick={() => navigate("/admin/companies")}
            >
              Cancel
            </Button>
            <Button type="submit">Continue</Button>
          </div>
         </form>
        </div>
      </div>
    </>
  );
};

export default CompaniesCreate;
