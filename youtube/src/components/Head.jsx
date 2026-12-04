import React from "react";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";

const Head = () => {

  const dispatch = useDispatch();

 const toggleMenuHandler = () => {
  dispatch(toggleMenu());
 };
  
  return (
    <div className="grid grid-flow-col p-4 m-2 shadow-lg">
      <div className="flex items-start gap-2 col-span-1">
        <img
          onClick={() => toggleMenuHandler()}
          className="h-8 cursor-pointer"
          src="https://css-tricks.com/wp-content/uploads/2012/10/threelines.png"
          alt="menu"
        />
        <img
          className="h-8 cursor-pointer"
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/960px-YouTube_Logo_2017.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
          alt="youtube logo"
        />
      </div>

      <div className="col-span-10 text-center">
        <input
          className="w-1/2 border border-gray-400 rounded-l-full p-2 focus:outline-none"
          type="text"
          placeholder="Search"
        />
        <button className="border border-gray-400 bg-gray-100 rounded-r-full p-2 px-4">
          🔍︎
        </button>
      </div>

      <div className="col-span-1">
        <img
          className="flex items-center justify-center h-8"
          src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
          alt="user icon"
        />
      </div>
    </div>
  );
};

export default Head;
