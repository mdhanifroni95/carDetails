import React from "react";
const cars = [
  {
    title: "Luxury Sedan",
    brand: "Mercedes",
    year: "2023",
    price: "$80,000",
    premium: "Yes",
  },
  {
    title: "Family SUV",
    brand: "Toyota",
    year: "2022",
    price: "$45,000",
    premium: "No",
  },
  {
    title: "Sports Car",
    brand: "Porsche",
    year: "2023",
    price: "$120,000",
    premium: "Yes",
  },
  {
    title: "Electric Hatchback",
    brand: "Nissan",
    year: "2022",
    price: "$35,000",
    premium: "No",
  },
  {
    title: "Luxury SUV",
    brand: "BMW",
    year: "2023",
    price: "$90,000",
    premium: "Yes",
  },
];
const CarCard = ({ car }) => {
  const fields = ["brand", "year", "price", "premium"];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{car.title}</h3>
      <div className="space-y-2">
        {fields.map((field) => (
          <div key={field} className="text-sm">
            <span className="font-medium text-gray-900">
              {/* {console.log(field.slice(1))} */}
              {field.charAt(0).toUpperCase() + field.slice(1)}:
            </span>
            <span className="text-gray-700 ml-1">{car[field]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CarListings = () => {
  return (
    <div className="bg-gray-100 py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* First row - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {cars.slice(0, 3).map((car, index) => (
            <CarCard key={index} car={car} />
          ))}
        </div>

        {/* Second row - 2 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {cars.slice(3, 5).map((car, index) => (
            <CarCard key={index + 3} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarListings;
