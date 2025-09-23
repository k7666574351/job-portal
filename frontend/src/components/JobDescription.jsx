import React from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

const JobDescription = () => {
  const isApplied = false;
  return (
    <div className="max-w-7xl mx-auto my-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-xl">Frontend Developer</h1>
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
        <Button
          disabled={isApplied}
          className={`rounded-lg ${
            isApplied
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-[#8401ff] hover:bg-[#7300de]"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>
      <h1 className="border-b-2 border-b-gray-300 font-md my-4 py-4">
        Job Description
      </h1>
      <div>
        <h1 className="font-bold my-1 ">
          Role:
          <span className="pl-4 font-normal text-gray-800">
            Frontend Developer
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Location:
          <span className="pl-4 font-normal text-gray-800">
            Pune
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Description:
          <span className="pl-4 font-normal text-gray-800">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias nobis vel maxime cum voluptas quibusdam modi, recusandae tenetur sequi? Iure.
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Experience:
          <span className="pl-4 font-normal text-gray-800">
            2 years
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Salary:
          <span className="pl-4 font-normal text-gray-800">
            12LPA
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Total Applicants:
          <span className="pl-4 font-normal text-gray-800">
            4
          </span>
        </h1>
        <h1 className="font-bold my-1 ">
          Posted Date:
          <span className="pl-4 font-normal text-gray-800">
            22/9/2025
          </span>
        </h1>
      </div>
    </div>
  );
};

export default JobDescription;
