import React, { use } from "react";
import Bottle from "../Bottle/Bottle";

const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);
  // console.log(bottles);
  return (
    <div>
      <h3 className="text-center text-xl">Bottles: {bottles.length}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-5 ">
        {bottles.map((bottle) => (
          <Bottle key={bottle.id} bottle={bottle}></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
