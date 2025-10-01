import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "../redux/jobSlice";

const categories = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
];

const CategoryCarousel = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="w-full my-20">
      <Carousel className="w-full max-w-3xl mx-auto">
        <CarouselContent className="-ml-2 md:-ml-4">
          {categories.map((cat, index) => (
            <CarouselItem
              key={index}
              className="md:basis-1/2 lg:basis-1/3 px-6"
            >
              <Button
                onClick={() => searchJobHandler(cat)}
                className="w-full  
                            font-medium rounded-lg
                            duration-300 bg-[#8401ff] px-6 py-4 hover:bg-purple-800 transition text-white flex items-center justify-center"
              >
                {cat}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="-left-10 top-0.5" />
        <CarouselNext className="-right-5 top-0.5" />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
