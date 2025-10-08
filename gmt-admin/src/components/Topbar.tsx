import { FiSearch, FiBell, } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";

const Topbar = () => {
    return (
        <div className="flex items-center justify-between bg-white border-b px-6 py-3">
            {/* Search */}
            <div className="w-1/3">

                <h4>User Management</h4>
            </div>

            {/* Right Section */}
            <div className="w-2/5 flex justify-between items-center gap-5 ">
                {/* <div>
                    <FiSearch className=" top-3 left-3 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="pl-10 pr-4 py-2 w-full border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>
                <div >
                    <FiBell className="text-gray-500 text-lg cursor-pointer" />
                    <img
                        src="https://i.pravatar.cc/40"
                        alt="User Avatar"
                        className="w-10 h-10 rounded-full border"
                    />
                </div> */}
                <div className="relative">
                    <FiSearch className="absolute top-3 left-3 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="py-2 px-8 w-[250px] border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />

                </div>

                <div className="flex items-center gap-5">


                    <FiBell className="text-gray-500 text-lg cursor-pointer" />
                    <img
                        src="https://i.pravatar.cc/40"
                        alt="User Avatar"
                        className="w-8 h-8 rounded-full border"
                    />
                    <IoMdArrowDropdown className="text-gray-500 text-lg cursor-pointer" />
                </div>



            </div>
        </div>
    );
};

export default Topbar;
