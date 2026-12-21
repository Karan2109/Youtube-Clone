import React, { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../utils/constants";
import VdoCards, { AdVideoCard } from "./VdoCards";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    try {
      const data = await fetch(YOUTUBE_VIDEOS_API);
      const json = await data.json();
      setVideos(Array.isArray(json.items) ? json.items : []);
    } catch (error) {
      console.error("Failed to fetch videos", error);
      setVideos([]);
    }
  };
  return (
    <div className="flex flex-wrap">
      {/* {videos[0] ? <VdoCards info={videos[0]} /> : null} */}
      <AdVideoCard info={videos[1]} />
      {videos.map((video) => (
        <VdoCards key={video.id} info={video} />
      ))}
    </div>
  );
};

export default VideoContainer;
