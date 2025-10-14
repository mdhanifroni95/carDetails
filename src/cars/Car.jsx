import Header from "./Header";
import Search from "./Search";
import CarListings from "./CarList";
import { useState } from "react";

const Car = () => {
  const carsArr = [
    {
      id: 1,
      title: "Luxury Sedan",
      brand: "Mercedes",
      year: "2023",
      price: "$80,000",
      premium: "Yes",
    },
    {
      id: 2,
      title: "Family SUV",
      brand: "Toyota",
      year: "2022",
      price: "$45,000",
      premium: "No",
    },
    {
      id: 3,
      title: "Sports Car",
      brand: "Porsche",
      year: "2023",
      price: "$120,000",
      premium: "Yes",
    },
    {
      id: 4,
      title: "Electric Hatchback",
      brand: "Nissan",
      year: "2022",
      price: "$35,000",
      premium: "No",
    },
    {
      id: 5,
      title: "Luxury SUV",
      brand: "BMW",
      year: "2023",
      price: "$90,000",
      premium: "Yes",
    },
    {
      id: 6,
      title: "Luxury SWE",
      brand: "BMW",
      year: "2023",
      price: "$90,000",
      premium: "Yes",
    },
    {
      id: 7,
      title: "Luxury SWE",
      brand: "BMW",
      year: "2023",
      price: "$90,000",
      premium: "Yes",
    },
  ];

  const [searchItem, setSearchItem] = useState("");
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);

  return (
    <div className="mx-4 p-2">
      <Header />
      <Search
        searchItem={searchItem}
        onSearchCar={setSearchItem}
        showPremiumOnly={showPremiumOnly}
        onTogglePremium={() => setShowPremiumOnly((prev) => !prev)}
      />

      <CarListings
        cars={carsArr}
        searchItem={searchItem}
        showPremiumOnly={showPremiumOnly}
      />
    </div>
  );
};

export default Car;
