import Image from "next/image";
import React from "react";
import { LiveItem } from "../types/app";
export type LiveCardProps = LiveItem;

const LiveCard = ({ img, title }: LiveCardProps) => {
  return (
    <div className=" cursor-pointer hover:scale-105 transform transition duration-300 ease-out">
      <div className="relative h-80 w-80 hover:scale-105 transform transition">
        <Image src={img} alt="Live-card-img" fill />
      </div>
      <h3 className="text-2xl mt-3">{title}</h3>
    </div>
  );
};

export default LiveCard;
