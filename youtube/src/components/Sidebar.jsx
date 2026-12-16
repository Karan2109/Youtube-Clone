import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  // early Return Pattern
  if (!isMenuOpen) return null;

  return (
    <div className="p-4 shadow-lg w-48">
      <ul className="mt-2 mb-2">
        <Link to="/"><li className="text-sm font-medium">Home</li></Link>
        <li className="text-sm font-medium">Shorts</li>
        <li className="text-sm font-medium">Video</li>
        <li className="text-sm font-medium">Live</li>
        <li className="text-sm font-medium">Subscriptions</li>
        <li className="text-sm font-medium">Originals</li>
      </ul>

      <h1 className="text-lg font-bold">Subscriptions</h1>
      <ul className="mt-2 mb-2">
        <li className="text-sm font-medium">Music</li>
        <li className="text-sm font-medium">Sports</li>
        <li className="text-sm font-medium">Gaming</li>
        <li className="text-sm font-medium">Movies</li>
      </ul>

      <h1 className="text-lg font-bold">Watch Later</h1>
      <ul className="mt-2 mb-2">
        <li className="text-sm font-medium">Liked Videos</li>
        <li className="text-sm font-medium">Watch Later</li>
      </ul>
    </div>
  );
};

export default Sidebar;
