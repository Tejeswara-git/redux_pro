import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addComment } from "../commentslice";

const Commentform = () => {
  const dispatch = useDispatch();
  const [handlecomment, sethandlecomment] = useState("");
  const handlesubmit = (event) => {
    event.preventDefault();
    console.log("Form submitted");
    dispatch(addComment(handlecomment));

    sethandlecomment("");
  };

  return (
    <form
      className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 max-w-lg mx-auto"
      onSubmit={handlesubmit}
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Add a Comment</h2>
      <div className="mb-4">
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="comment"
        >
          Comment
        </label>
        <textarea
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          id="comment"
          value={handlecomment}
          onChange={(event) => sethandlecomment(event.target.value)}
          placeholder="Write your comment here"
        ></textarea>
      </div>
      <div className="flex items-center justify-between">
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default Commentform;
