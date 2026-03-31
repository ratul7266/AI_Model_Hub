import React from "react";
import { use } from "react";

function Models({ modelPromise }) {
  const models = use(modelPromise);
  console.log(models);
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
          <div className="shadow-xl rounded-lg border overflow-hidden border-zinc-100">
            <div className="flex justify-center items-center h-56 bg-zinc-200 overflow-hidden">
              <img className="h-40 w-40 object-contain" src={model.image} />
            </div>
            <div className="badge badge-error">{model.status}</div>
            <div className="space-y-5 p-5">
              <h2 className="text-2xl font-bold">{model.title}</h2>
              <p className="text-base text-gray-500">{model.description}</p>
              <h1 className="text-3xl font-bold">${model.price}/month</h1>
              <button className="btn btn-soft w-full p-6 text-xl font-medium hover:bg-[#e70054]  bg-[#e7000b] text-white rounded-2xl">
                Subscribe Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Models;
