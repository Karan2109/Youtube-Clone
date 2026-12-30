const GOOGLE_API_KEY = "AIzaSyA1-WGTA92PhB6omLzi5S3sNjVZov6jFv4";

export const CHAT_MESSAGE_LIMIT = 11;

export const YOUTUBE_VIDEOS_API = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=IN&key=${GOOGLE_API_KEY}`;

export const YOUTUBE_SEARCH_API =
  "/api/youtube-suggest?client=firefox&ds=yt&q=";
