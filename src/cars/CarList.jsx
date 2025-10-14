import CarDetails from "./CarDetails";

const CarListings = ({ cars, searchItem, showPremiumOnly }) => {
  const filteredCars = cars.filter(
    (car) =>
      car.title.toLowerCase().includes(searchItem.toLowerCase()) &&
      (!showPremiumOnly || car.premium === "Yes")
  );

  return (
    <div className="bg-gray-100 py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {filteredCars.length > 0 ? (
          <div className="flex flex-wrap gap-6 justify-start">
            {filteredCars.map((car) => (
              <div
                key={car.id}
                className="w-full sm:w-[48%] md:w-[31%] flex-shrink-0"
              >
                <CarDetails car={car} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center test-lg mt-10">
            No cars found matching your criteria.
          </p>
        )}
      </div>
    </div>
  );
};

export default CarListings;
