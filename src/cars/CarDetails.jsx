import React from "react";

const CarDetails = ({ car }) => {
  const fields = ["brand", "year", "price", "premium"];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        {car.title}
        <div className="space-y-2">
          {fields.map((field) => (
            <div key={field} className="text-sm">
              <span className="font-medium text-gray-900">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </span>
              <span className="text-gray-700 ml-1">{car[field]}</span>
            </div>
          ))}
        </div>
      </h3>
    </div>
  );
};

export default CarDetails;
