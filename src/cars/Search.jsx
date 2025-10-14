import React from "react";

const Search = ({
  searchItem,
  onSearchCar,
  showPremiumOnly,
  onTogglePremium,
}) => {
  return (
    <form action="">
      <input
        type="search"
        name=""
        id=""
        value={searchItem}
        onChange={(e) => onSearchCar(e.target.value)}
        placeholder="Search Cars"
        className="w-2xl border border-gray-400 rounded-md p-1 m-2"
      />
      <input
        type="checkbox"
        checked={showPremiumOnly}
        onChange={onTogglePremium}
        name=""
        id=""
      />{" "}
      <span>Show Premium only</span>
    </form>
  );
};

export default Search;
