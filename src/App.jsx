import { Suspense } from "react";
import Banner from "./component/Banner";
import Footer from "./component/Footer";
import Models from "./component/Models";
import NavBar from "./component/NavBar";


const getModels = async () => {
  const res = await fetch("/aiTools.json")
  return res.json();
}
const modelPromise = getModels();

function App() {
  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      
      <Models modelPromise={modelPromise}/>
      
      <Footer></Footer>
    </>
  );
}

export default App;
