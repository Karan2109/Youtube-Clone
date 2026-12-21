import React from "react";

export const commentsData = [
  {
    id: 1,
    name: "Karan Singh",
    text: "This is an amazing video! Really helpful tutorial.",
    replies: [
      {
        id: 2,
        name: "Rahul Sharma",
        text: "Absolutely! I learned a lot from this.",
        replies: [
          {
            id: 3,
            name: "Priya Patel",
            text: "Same here. The explanation was very clear.",
            replies: [],
          },
        ],
      },
      {
        id: 4,
        name: "Amit Verma",
        text: "Thanks for sharing this video!",
        replies: [],
      },
    ],
  },
  {
    id: 5,
    name: "Sneha Gupta",
    text: "Can you make a tutorial on Redux Toolkit next?",
    replies: [
      {
        id: 6,
        name: "Karan Singh",
        text: "Yes! That would be a great topic.",
        replies: [],
      },
    ],
  },
  {
    id: 7,
    name: "Rohit Mehta",
    text: "Watching this in 2026. Still relevant!",
    replies: [
      {
        id: 8,
        name: "Neha Joshi",
        text: "Good tutorials never get old.",
        replies: [
          {
            id: 9,
            name: "Rohit Mehta",
            text: "Exactly! That's why I keep coming back.",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 10,
    name: "Ankit Kumar",
    text: "Please explain React performance optimization.",
    replies: [],
  },
];

const Comment = ({ data }) => {
  const { name, text, replies } = data;
  return (
    <div className="flex shadow-sm bg-gray-100 p-2 rounded-lg my-2">
      <img
        className="w-12 h-12"
        src="https://via.placeholder.com/40"
        alt="user"
      />
      <div className="px-3">
        <p className="font-bold">{name}</p>
        <p className="text-sm text-gray-500">{text}</p>
      </div>
    </div>
  );
};

const CommentList = ({ comments }) => {
  return (
    <div>
      {comments.map((comment) => (
        <Comment key={comment.id} data={comment} />
      ))}
    </div>
  );
};

const CommentContainer = () => {
  return (
    <div className="m-5 p-2">
      <h1 className="text-2xl font-bold">Comments</h1>
      {/* <Comment data={commentsData[0]} /> */}
      <CommentList comments={commentsData} />
    </div>
  );
};

export default CommentContainer;
