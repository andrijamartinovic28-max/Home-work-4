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
    <>
      <Products tax={tax} />
      <button onClick={onClickBtn}>{name}</button>

      <div>
        <input
          type="text"
          onInput={(e) => setTax(e.target.value)}
          placeholder="Type a new tax"
        />
      </div>
      <input type="text" onInput={(e) => setName(e.target.value)} />
    </>
  );
}
export default MyApp;
