import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal, Calendar } from "lucide-react";
import { Avatar, AvatarImage } from "../ui/avatar";

const CompaniesTable = () => {
  const { companies = [], searchCompanyByText } = useSelector(
    (store) => store.company
  );
  const [filterCompany, setFilterCompany] = useState(companies);
  const navigate = useNavigate();

  useEffect(() => {
    const filtered = companies.filter((company) => {
      if (!searchCompanyByText) return true;
      return company?.companyName
        ?.toLowerCase()
        .includes(searchCompanyByText.toLowerCase());
    });
    setFilterCompany(filtered);
  }, [companies, searchCompanyByText]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <Table>
        <TableCaption className="pb-4">
          A list of your registered companies
        </TableCaption>
        <TableHeader className="bg-gray-50/50">
          <TableRow>
            <TableHead className="w-20">Logo</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence mode="wait">
            {filterCompany.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-40 text-center text-gray-500 font-medium"
                >
                  {companies.length === 0
                    ? "You haven't registered any company yet."
                    : "No matches found."}
                </TableCell>
              </TableRow>
            ) : (
              filterCompany.map((company, index) => (
                <motion.tr
                  key={company._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-blue-50/30 transition-colors group cursor-default"
                >
                  <TableCell>
                    <Avatar className="h-10 w-10 border border-gray-100 shadow-sm">
                      <AvatarImage src={company.logo || "w7.pngwing.com"} />
                    </Avatar>
                  </TableCell>
                  <TableCell className="font-semibold text-gray-800">
                    {company?.companyName}
                  </TableCell>
                  <TableCell className="text-gray-500">
                    <div className="flex items-center gap-2 text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      {company.createdAt?.split("T")[0]}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Popover>
                      <PopoverTrigger className="p-2 hover:bg-gray-100 rounded-full transition-all">
                        <MoreHorizontal className="text-gray-400" />
                      </PopoverTrigger>
                      <PopoverContent className="w-36 p-2 rounded-xl">
                        <div
                          onClick={() =>
                            navigate(`/admin/companies/${company._id}`)
                          }
                          className="flex items-center gap-3 p-2 cursor-pointer hover:bg-blue-50 text-blue-600 rounded-lg transition-all"
                        >
                          <Edit2 className="w-4" />
                          <span className="text-sm font-medium">
                            Edit Profile
                          </span>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </motion.tr>
              ))
            )}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  );
};

export default CompaniesTable;
