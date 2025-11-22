import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { setSearchedQuery } from "../redux/jobSlice";
import { useDispatch } from "react-redux";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi", "Pune", "Mumbai", "Hyderabad"],
  },
  {
    filterType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "Graphics Designer",
      "Fullstack Developer",
    ],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "1-5 Lakh", "5-15 Lakh", "15-40 Lakh"],
  },
];

const FilterCard = () => {
  const [selectedvalue, setSelectedValue] = useState("");
  const dispatch=useDispatch()
  const changeHandler = (value) => {
    setSelectedValue(value);
  };
  useEffect(() => {
    dispatch(setSearchedQuery(selectedvalue));
  }, [selectedvalue]);
  return (
    <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-sm border border-gray-200">
      <h1 className="text-xl font-semibold text-gray-800">Filter Jobs</h1>
      <hr className="my-4 border-gray-300" />

      <RadioGroup value={selectedvalue} onValueChange={changeHandler}>
        {filterData.map((data, index) => (
          <div key={index} className="mb-6">
            <h2 className="font-bold text-lg text-gray-700 mb-3">
              {data.filterType}
            </h2>

            {data.array.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-3 mb-2 px-2 py-1 rounded-md 
                           hover:bg-purple-50 data-[state=checked]:bg-purple-100 transition"
              >
                <RadioGroupItem
                  value={item}
                  id={`${data.filterType}-${idx}`}
                  className="h-4 w-4 border-2 border-gray-400 text-[#8401ff] 
                             focus:ring-[#8401ff] data-[state=checked]:border-[#8401ff]"
                />
                <Label
                  htmlFor={`${data.filterType}-${idx}`}
                  className="text-gray-700 cursor-pointer"
                >
                  {item}
                </Label>
              </div>
            ))}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;
