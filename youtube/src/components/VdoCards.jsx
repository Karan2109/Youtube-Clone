import React from "react";
import { Link } from "react-router-dom";

const VdoCards = ({ info }) => {
  if (!info) return null;

  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails } = snippet;

  return (
    <Link to={`/watch/${info.id}`} className="p-2 m-2 w-72 shadow-lg block">
      <img className="rounded-lg" src={thumbnails.medium.url} alt="Thumbnail" />
      <ul>
        <li className="font-bold py-2">{channelTitle}</li>
        <li className="py-2">{title}</li>
        <li>{statistics?.viewCount} views</li>
      </ul>
    </Link>
  );
};


// Higher Order Component
export const AdVideoCard = ({ info }) => {
  return (
    <div className="p-1 m-1 border border-pink-600">
      <VdoCards info={info} />
    </div>
  );
};

export default VdoCards;
