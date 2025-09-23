import React from "react";
import { Button } from "./ui/button";

import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { BookmarkIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Job = () => {
  const navigate=useNavigate();
  const jobId="dfssasdsad";
  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gary-100">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">2 days ago</p>
        <Button variant="outline" className="rounded-full" size="icon">
          <BookmarkIcon />
        </Button>
      </div>
      <div className="flex items-center gap-2 my-2">
        <Button className="p-6" variant="outline" size="icon">
          <Avatar>
            <AvatarImage src="https://i.fbcd.co/products/resized/resized-750-500/logo-set-26-03-78a1ebac05279e80ffef88d7519750a7eb3a0b200bd81594f0bca5c64fa1bf97.jpg" />
          </Avatar>
        </Button>
        <div>
          <h1 className="font-md text-lg">Company Name</h1>
          <p className="text-sm">India</p>
        </div>
      </div>
      <div className="">
        <h1 className="font-bold text-lg my-2">Title</h1>
        <p className="text-sm text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt,
          tempora obcaecati! Sunt ullam non obcaecati enim iusto, earum
          exercitationem dignissimos?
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
      <div className="flex items-center gap-4 mt-4">
        <Button variant="outline" onClick={()=>navigate(`/description/${jobId}`)}>Details</Button>
        <Button className="bg-[#8401ff] hover:bg-[#7300de]">Save for Later</Button>
      </div>
    </div>
  );
};

export default Job;
