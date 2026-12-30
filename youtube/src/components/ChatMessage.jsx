import React from "react";

const ChatMessage = ({name, message}) => {
  return (
    <div className="flex items-center p-2 shadow-sm py-2">
      <img
        className="flex items-center justify-center h-8"
        src="https://freesvg.org/img/abstract-user-flat-3.png"
        alt="user icon"
      />
      <span className="font-bold px-2 text-sm">{name}</span>
      <span className="text-sm text-gray-500">{message}</span>
    </div>
  );
};

export default ChatMessage;
