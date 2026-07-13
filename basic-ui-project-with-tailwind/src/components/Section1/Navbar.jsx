import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between py-8 px-18 items-center ">
      <h4 className="bg-black text-white px-6 py-2 rounded-full uppercase">
        Target Audience
      </h4>
      <button className="bg-gray-300 px-6 py-2 rounded-full uppercase tracking-wider text-sm">
        Digital Banking Plateform
      </button>
    </div>
  );
};

export default Navbar;
