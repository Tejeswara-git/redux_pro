import React from "react";
import { useSelector } from "react-redux";

const Newcomments = () => {
  const newcom = useSelector((state) => state.newcomment.comment);

  return (
    <div>
      <h2>New comments</h2>
      {newcom.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  );
};

export default Newcomments;
