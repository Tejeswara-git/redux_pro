import React from "react";
import { useSelector } from "react-redux";

const Navabar = () => {
  const updatedlikes = useSelector((state) => state.counter.value);
  const upadtedsubs = useSelector((state) => state.newsub.users);
  const updatedcomments = useSelector((state) => state.newcomment.comment);

  return (
    <nav className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white py-4 shadow-lg">
      <div className="container mx-auto flex justify-around">
        <div className="nav-com text-lg font-semibold">
          Comments: {updatedcomments.length}
        </div>
        <div className="nav-sub text-lg font-semibold">
          Subscriptions: {upadtedsubs.length}
        </div>
        <div className="nav-like text-lg font-semibold">
          Likes: {updatedlikes}
        </div>
      </div>
    </nav>
  );
};

export default Navabar;
