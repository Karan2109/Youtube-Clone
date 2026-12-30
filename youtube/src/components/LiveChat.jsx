import React, { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { generateRandomName, generateRandomMessage } from "../utils/helper";

const LiveChat = () => {
  const [liveMessage, setLiveMessage] = useState("");
  const dispatch = useDispatch();

  const chatMessages = useSelector((store) => store.chat.messages);

  useEffect(() => {
    const timer = setInterval(() => {
      //   console.log("Sending message");
      dispatch(
        addMessage({
          name: generateRandomName(),
          message: generateRandomMessage(),
        }),
      );
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
    <div className="w-full h-[500px] ml-2 border border-black p-2 rounded-lg bg-slate-100 overflow-y-scroll flex flex-col-reverse">
      {chatMessages.map((c, index) => (
        <ChatMessage key={index} name={c.name} message={c.message} />
      ))}
    </div>

    <form className="w-full  border border-black rounded-lg bg-slate-100 flex items-center" onSubmit={(e) => {
      e.preventDefault();
      dispatch(addMessage({name: "Karan Singh", message: liveMessage}));
      setLiveMessage("");
    }}> 
      <input type="text"placeholder="Enter your message" className="w-full p-2 rounded-lg" value={liveMessage} onChange={(e) => setLiveMessage(e.target.value)} />
      <button className="bg-blue-500 text-white p-2 rounded-lg">Send</button>
    </form>
    </>
  );
};

export default LiveChat;
