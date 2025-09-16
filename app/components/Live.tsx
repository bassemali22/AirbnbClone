import React from "react";
import MainHeading from "./MainHeading ";
import { getLive } from "../utils/api";
import { LiveData } from "../types/app";
import LiveCard from "./LiveCard";

const Live = async () => {
  const liveData: LiveData = await getLive();
  console.log(liveData);
  return (
    <div className="container pt-6">
      <MainHeading title="Live Anywhere " />
      <div className="flex space-x-3 overflow-scroll no-scrollbar p-3 ml-3">
        {liveData.map((item) => (
          <LiveCard key={item.img} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Live;
