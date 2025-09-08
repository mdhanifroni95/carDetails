import React from "react";

const Search = () => {
  return (
    <>
      <input
        type="search"
        name=""
        id=""
        placeholder="Search Cars"
        className="w-2xl border border-gray-400 rounded-md p-1 m-2"
      />
      <input type="checkbox" name="" id="" /> <span>Show Premium only</span>
    </>
  );
};

export default Search;
