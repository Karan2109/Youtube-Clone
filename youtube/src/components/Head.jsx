import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import { cacheResults } from "../utils/searchSlice";

const Head = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  // console.log(searchQuery);

  const searchCache = useSelector((store) => store.search);
  const dispatch = useDispatch();

  useEffect(() => {
    // API call to get search suggestions

    // Make the API call after every key press
    // but the difference between 2 calls is < 200ms
    // declined API calls

    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);
    // clearTimeout if the user stops typing for 200ms
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const getSearchSuggestions = async () => {
    // console.log("API call for search suggestions", searchQuery);
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
    const json = await data.json();
    console.log(json[1]);
    setSuggestions(json[1]);

    // update the cache
    dispatch(cacheResults({ [searchQuery]: json[1] }));
  };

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

      <div className="col-span-10 flex justify-center">
        <div className="relative w-4/5 max-w-2xl">
          <div className="flex">
            <input
              className="w-full border border-gray-400 rounded-l-full p-2 focus:outline-none"
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}

              // onFocus={() => setIsFocused(true)}
              // onBlur={() => setIsFocused(false)}
            />
            <button className="border border-gray-400 bg-gray-100 rounded-r-full p-2 px-4">
              🔍︎
            </button>
          </div>
          {searchQuery && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white shadow-lg py-2 rounded-lg z-20">
              <ul>
                {suggestions.map((s) => (
                  <li
                    key={s}
                    className="py-2 px-3 hover:bg-gray-100 cursor-pointer text-left"
                  >
                    🔍︎ {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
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
