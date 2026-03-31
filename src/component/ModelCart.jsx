import { useState } from "react";
import { toast } from "react-toastify";


function ModelCart({model,carts,setCarts}) {
      const [isSubscribe , setIsSubscribe] = useState(false)

      const handleSubscription = () => {
        setIsSubscribe(true)

        const isFound = carts.find((item) => item.id === model.id);

    if (isFound) {
      toast.error("Item already in cart!");
      return;
    }


        setCarts([...carts, model])
        toast.success("Item added to card")
      }
    return (
        <div className="shadow-xl rounded-lg border overflow-hidden border-zinc-100">
            <div className="flex justify-center items-center h-56 bg-zinc-200 overflow-hidden">
              <img className="h-40 w-40 object-contain" src={model.image} />
            </div>
            <div className="badge badge-error">{model.status}</div>
            <div className="space-y-5 p-5">
              <h2 className="text-2xl font-bold">{model.title}</h2>
              <p className="text-base text-gray-500">{model.description}</p>
              <h1 className="text-3xl font-bold">${model.price}/month</h1>
              <button onClick={handleSubscription} className="btn btn-soft w-full p-6 text-xl font-medium hover:bg-[#e70054]  bg-[#e7000b] text-white rounded-2xl ">
                {isSubscribe ? 'Subscribed' : 'Subscribe Now'}
              </button>
            </div>
          </div>
    );
}

export default ModelCart;