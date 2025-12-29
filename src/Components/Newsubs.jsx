import React from "react";
import { useSelector } from "react-redux";

const Newsubs = () => {
  const subie = useSelector((state) => state.newsub.users);
  return (
    <div>
      <h2>New Subscriptions</h2>
      {subie.map((user) => (
        <div>{user}</div>
      ))}
    </div>
  );
};

export default Newsubs;
