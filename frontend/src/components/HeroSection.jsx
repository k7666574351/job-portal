import React, { useState } from "react";
import heroImg from "../assets/hero.png";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "../redux/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="bg-gradient-to-r from-[#8401ff] to-purple-700 text-white py-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-6 gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Find Your <span className="text-yellow-300">Dream Job</span> Today
          </h1>
          <p className="mt-4 text-lg text-gray-200 max-w-lg mx-auto md:mx-0">
            Explore thousands of job listings, connect with top recruiters, and
            take the next step in your career with JobPortal.
          </p>

          <div className="mt-8 max-w-xl mx-auto md:mx-0">
            <div className="flex items-center bg-white rounded-full shadow-lg overflow-hidden">
              <input
                type="text"
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find your dream job"
                className="flex-grow px-6 py-3 text-gray-700 focus:outline-none"
              />
              <button
                onClick={searchJobHandler}
                className="bg-[#8401ff] px-6 py-4 hover:bg-purple-800 transition text-white flex items-center justify-center"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <img
            className="w-full max-w-lg mx-auto rounded-xl shadow-2xl"
            src={heroImg}
            alt="Job portal hero"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
