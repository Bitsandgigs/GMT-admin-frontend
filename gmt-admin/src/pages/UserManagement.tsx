import { FiSearch, } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
const UserManagement = () => {
  return (
    <div className="">
      <div className="flex justify-between items-center  px-3 py-6">
        <div className="">

          <h2 className="text-2xl font-semibold ">User Management</h2>
        </div>


        <div className="relative flex items-center gap-3">
          <FiSearch className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="py-2 px-8 w-[250px] border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <Button className="bg-[#FFFFFF] text-[#484C5E] border border-[#F0F0F0] cursor-pointer py-5 px-5">Add New User

          </Button>
          <Button className="bg-[#FFFFFF] text-[#484C5E] border border-[#F0F0F0] cursor-pointer py-5 px-5">Filter
            <IoMdArrowDropdown className="inline-block ml-2" />
          </Button>

        </div>

      </div>
      <div className="bg-white rounded-lg shadow border">
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
            <TableHeader className="bg-[#FAFAFA] shadow-sm font-bold text-[#1C1C1E] text-2xl  px-6 py-4">
            <TableRow className="">
              <TableHead className="py-2 text-[px-6 py-6">Name</TableHead>
              <TableHead className="py-2">Email</TableHead>
              <TableHead className="py-2">Password</TableHead>
              <TableHead className="py-2">Status</TableHead>
              <TableHead className="py-2">Actions</TableHead>
            </TableRow>
            </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="text-lg">INV001</TableCell>
              <TableCell className="text-lg">Paid</TableCell>
              <TableCell className="text-lg">Credit Card</TableCell>
              <TableCell className="text-lg">$250.00</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="border border-[#F0F0F0] cursor-pointer">
                    <BsThreeDotsVertical />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default UserManagement;
