import React, { useState } from "react";
import SubForm from "./SubForm";
import Commentform from "./Commentform";

import { useDispatch } from "react-redux";
import { increment } from "../counterslice";
import Newsubs from "./Newsubs";
import Newcomments from "./Newcomments";

const Postdisplay = () => {
  const [handlesub, sethandlesub] = useState(false);
  const [handlecomment, sethandlecomment] = useState(false);

  const showsub = () => {
    sethandlesub(!handlesub);
  };
  const showcomment = () => {
    sethandlecomment(!handlecomment);
  };

  const dispatch = useDispatch();
  const handleLike = () => {
    dispatch(increment());
  };

  return (
    <div className="bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 shadow-lg rounded-lg p-6 max-w-2xl mx-auto my-8">
      <h2 className="text-3xl font-bold mb-4 text-center text-purple-700">
        Post Title
      </h2>
      <div className="flex justify-center mb-4">
        <img
          src="/public/assests/image.png"
          alt="Post"
          className="rounded-lg shadow-md"
        />
      </div>
      <p className="text-gray-700 mb-4 text-center">
        This is a sample post description. It looks great with Tailwind CSS!
      </p>
      <div className="flex justify-between">
        <button
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          onClick={handleLike}
        >
          LIKE
        </button>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={showcomment}
        >
          Comment
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          onClick={showsub}
        >
          SUBSCRIBE
        </button>
      </div>

      <div className="dis-froms">
        {handlesub && <SubForm />}
        {handlecomment && <Commentform />}
      </div>

      <div className="show-lsit">
        <Newsubs />
        <Newcomments />
      </div>
    </div>
  );
};
export default Postdisplay;
