import React from "react";

const Bottle = (bottle) => {
  console.log(bottle);
  const bottleInfo = bottle.bottle;
  return (
    <div className="text-center border p-2">
      <img className="" src={bottleInfo.img} alt="" />
      <p className="text-2xl">{bottleInfo.name}</p>
      <p className="text-xl">${bottleInfo.price}</p>
      <p className="">In Stock: {bottleInfo.stock}</p>
      <button className="border rounded p-1 cursor-pointer">Buy Now</button>
    </div>
  );
};

export default Bottle;
