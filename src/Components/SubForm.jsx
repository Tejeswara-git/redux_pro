import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../subslice";

const SubForm = () => {
  const dispatch = useDispatch();

  const [sub, setsub] = useState("");
  const handlesubmit = (event) => {
    event.preventDefault();
    console.log("Form submitted");
    if (sub.trim() !== " ") {
      dispatch(addUser(sub));
    }
    setsub(" ");
  };

  return (
    <form
      className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 max-w-lg mx-auto"
      onSubmit={handlesubmit}
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Subscribe</h2>
      <div className="mb-4">
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="email"
        >
          Email
        </label>
        <input
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          id="email"
          type="email"
          placeholder="Enter your email"
          value={sub}
          onChange={(event) => setsub(event.target.value)}
        />
      </div>
      <div className="flex items-center justify-between">
        <button
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          Subscribe
        </button>
      </div>
    </form>
  );
};

export default SubForm;
