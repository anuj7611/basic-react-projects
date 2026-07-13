import React from "react";
import RightCardContent from "./RightCardContent";
// import "remixicon/fonts/remixicon.css";

const RightCard = (props) => {
  return (
    <div className=" w-60 rounded-4xl shrink-0 h-full overflow-hidden relative">
      <img className="h-full w-full object-cover" src={props.img} alt="" />

      <RightCardContent tag={props.tag} id={props.id}/>
    </div>
  );
};

export default RightCard;
