import React from "react";
type typeTtitle = {
  title: string;
};
const MainHeading = ({ title }: typeTtitle) => {
  return <div className="text-4xl font-semibold mb-5"> {title} </div>;
};

export default MainHeading;
