import "./style.css";
import Products from "./Components/Products";
import { useState } from "react";

function onClickBtn() {
  console.log("Works");
}

function MyApp() {
  let [name, setName] = useState("Andrija");
  let [tax, setTax] = useState(0);

  return (
    <div className="container">
      <Products tax={tax} />
      <div className="mt-5">
        <input
          className="from-control"
          type="text"
          onInput={(e) => setTax(e.target.value)}
          placeholder="Type a new tax"
        />
      </div>
    </div>
  );
}
export default MyApp;
