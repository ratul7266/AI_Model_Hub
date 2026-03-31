import React from "react";

import { use } from "react";
import ModelCart from "./ModelCart";

function Models({ modelPromise , carts,setCarts}) {
  const models = use(modelPromise);

  return (
    <div className="py-20 container mx-auto">
      <div className="text-center">
        <h2 className="text-5xl font-bold">Choose Your AI Model</h2>
        <p className="text-xl font-semibold text-gray-400">
          One subscription gives you access to all frontier AI models
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
        {models.map((model) => (
          <ModelCart key={model.id} model = {model} carts={carts} setCarts={setCarts}/>
        ))}
      </div>
    </div>
  );
}

export default Models;
