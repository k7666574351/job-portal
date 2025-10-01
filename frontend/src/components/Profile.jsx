import React, { useState } from "react";
import Navbar from "./shared/Navbar";

import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Contact, Mail, Pen } from "lucide-react";
import UpdateProfileDialogue from "./UpdateProfileDialogue";
import { useSelector } from "react-redux";
import useGetApppliedJobs from "../hooks/useGetAppliedJobs";

// const skills = ["html", "Css", "javascript", "React"];
const isResume = true;

const Profile = () => {
  useGetApppliedJobs();
    const [open,setOpen]=useState(false)
    const  {user}=useSelector(store=>store.auth)
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto bg-white my-5 p-8 border border-gray-200 rounded-2xl">
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src="https://i.fbcd.co/products/resized/resized-750-500/logo-set-26-03-78a1ebac05279e80ffef88d7519750a7eb3a0b200bd81594f0bca5c64fa1bf97.jpg" />
            </Avatar>
            <div>
              <h1 className="font-md text-xl">{user?.fullname}</h1>
              <p>{user?.profile?.bio}</p>
            </div>
          </div>
          <Button onClick={()=>setOpen(true)} className="text-right" variant="outline">
            <Pen />
          </Button>
        </div>
        <div className="my-5">
          <div className="flex items-center gap-3 my-2">
            <Mail />
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 my-2">
            <Contact />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>
        <div>
          <h1>Skills</h1>
          <div className="flex items-center gap-1">
            {
            user?.profile?.skills.length != 0 ? (
              user?.profile?.skills.map((item, index) =>( <Badge key={index}>
                {item}</Badge>))
            ) : (
              <span>NA</span>
            )}
          </div>
        </div>
        <div className="grid w-full max-w-sm gap-1.5 items-center pt-5">
          <Label className="text-md font-bold">Resume</Label>
          {isResume ? <a target="blank " href={user?.profile?.resume} className="text-blue-500 w-full hover:underline cursor-pointer">{user?.profile?.resumeOriginalName}</a> : <span>NA</span>}
        </div>
      </div>
        <div className="max-w-4xl mx-auto bg-white rounded-2xl">
            <h1 className="font-bold text-lg my-5">Applied Jobs</h1>
            <AppliedJobTable/>
        </div>
        <UpdateProfileDialogue open={open} setOpen={setOpen}/>
    </div>  

  ); 
};

export default Profile;
