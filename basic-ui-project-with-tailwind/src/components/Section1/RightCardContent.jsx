import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between">
      <h3 className="bg-white rounded-full w-10 h-10 flex justify-center items-center font-semibold text-xl">
        {props.id}
      </h3>
      <div className="text-white flex flex-col gap-15">
        <p className="text-md">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,
          dolorum quidem. Pariatur nulla animi assumenda!
        </p>
        <div>
          <button className="bg-blue-500 text-white font-semibold px-5 py-3 rounded-full cursor-pointer">
            {props.tag}
          </button>
          <button className="bg-blue-500 text-white font-medium px-4 py-2 rounded-full cursor-pointer">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
