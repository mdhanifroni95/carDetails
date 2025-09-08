import React from "react";
import Header from "./Header";
import Search from "./Search";
import CarListings from "./CarList";

const Car = () => {
  return (
    <div className="mx-4 p-2">
      <Header />
      <Search />
      <CarListings />
    </div>
  );
};

export default Car;
