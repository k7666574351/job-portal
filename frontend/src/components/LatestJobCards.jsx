
import React from "react";
import { Badge } from "./ui/badge";

const LatestJobCards = () => {
  return (
    <div className="p-5 rounded-md  bg-white border border-gray-300 cursor-pointer shadow-2xl">
      <div>
        <h1 className="font-medium text-lg">Company Name</h1>
        <p className="text-sm text-gray-500">India</p>
      </div>
      <div>
        <h1 className="font-bold text-lg my-2">Job Title</h1>
        <p className="text-sm text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque,
          consequuntur.
        </p>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Badge className={"text-blue-700 font-bold"} variant="ghost">
          12 Positions
        </Badge>
        <Badge className={"text-[#8401ff] font-bold"} variant="ghost">
          Part time
        </Badge>
        <Badge className={"text-purple-600 font-bold"} variant="ghost">
          12LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCards;
