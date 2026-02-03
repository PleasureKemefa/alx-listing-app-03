import React from "react";

const Header: React.FC = () => {
  return (
    <header className="w-full shadow sticky bg-white px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <div className="text-xl font-bold">
          StayFinder
        </div>
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search destinations..."
            className="w-full rounded-full border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div className="flex items-center gap-4 text-sm">
          <button className="font-medium">Sign in</button>
          <button className="rounded-full bg-black px-4 py-2 text-white">
            Sign up
          </button>
        </div>
      </div>
      <div className="mx-auto mt-4 flex max-w-7xl gap-6 overflow-x-auto text-sm text-gray-600">
        {[
          "Rooms",
          "Mansion",
          "Countryside",
          "Villa",
          "Apartment",
          "Cabin",
          "Beachfront"
        ].map((type) => (
          <span
            key={type}
            className="cursor-pointer whitespace-nowrap hover:text-black"
          >
            {type}
          </span>
        ))}
      </div>
    </header>
  );
};

export default Header;
