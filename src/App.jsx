import { useState } from "react";
import Banner from "./component/Banner";
import Footer from "./component/Footer";
import Models from "./component/Models";
import NavBar from "./component/NavBar";
import Cart from "./component/Cart";

const getModels = async () => {
  const res = await fetch("/aiTools.json");
  return res.json();
};
const modelPromise = getModels();

function App() {
  const [activeTab, setActiveTab] = useState("model")
  const [carts,setCarts] = useState([])
  console.log(carts)
  return (
    <>
      <NavBar carts={carts} />
      <Banner></Banner>
      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent">
        <input
          type="radio"
          name="my_tabs_1"
          className="tab rounded-full w-40"
          aria-label="Models"
          onClick={()=> setActiveTab("model")}
          defaultChecked
        />
        <input
          type="radio"
          name="my_tabs_1"
          className="tab rounded-full w-40"
          aria-label={`Cart (${carts.length})`}
          onClick={()=> setActiveTab("cart")}
        />
      </div>

      {activeTab === "model" && <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts} />}
      {activeTab === "cart" && <Cart carts={carts} setCarts={setCarts} /> }

      <Footer></Footer>

      {/* <ToastContainer/> */}
    </>
  );
}

export default App;
