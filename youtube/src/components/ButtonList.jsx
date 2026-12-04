import React from "react";
import Button from "./Button";

const names = [
  "All",
  "Gaming",
  "Sports",
  "Music",
  "Movies",
  "TV",
  "News",
  "Fashion",
  "Technology",
  "Education",
];

const ButtonList = () => {
  return (
    <div className="flex">
      {names.map((name) => {
        return <Button name={name} />;
      })}
    </div>
  );
};

export default ButtonList;
