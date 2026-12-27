import React from "react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Products(props) {
  console.log(props);
  let [products, setProducts] = useState({
    Iphone15: 700,
    Iphone16: 900,
    Iphone17: 1200,
  });
  let [newProductName, setNewProductName] = useState("");
  let [newProductPrice, setNewProductPrice] = useState("");
  let [infoMessage, setInfoMessage] = useState();
  function addNewProduct() {
    if (newProductName === "") {
      return;
    }
    if (newProductPrice === "") {
      return;
    }
    let addProduct = { [newProductName]: parseInt(newProductPrice) };
    setProducts((currentProduct) => ({ ...currentProduct, ...addProduct }));
  }
  function search(e) {
    const searchTerm = e.currentTarget.value.toLowerCase();
    const productNames = Object.keys(products);

    for (let product in productNames) {
      console.log(product);

      let productName = productNames[product].toLowerCase();

      if (searchTerm === productName) {
        setInfoMessage("Uspesno smo nasli proizvod");
        break;
      } else {
        setInfoMessage("Nismo pronasli vas proizvod");
      }
    }
  }
  return (
    <div className="">
      <button onClick={() => setProducts({})}>Delete products</button>
      <div className="d-flex justify-content-center">
        {Object.entries(products).map(([phone, price]) => (
          <div className="m-2">
            <h5>{phone}</h5>
            <p>${calulateTax(price, props.tax)}</p>
          </div>
        ))}
      </div>

      <div>
        <div>
          <p>{infoMessage}</p>
          <input
            placeholder="Unesite ime poroducta za pretragu"
            onInput={search}
          />
        </div>
        <h3>Dodavanje proizvoda</h3>
        <div className="mt-2">
          <input
            className="form-control"
            type="text"
            placeholder="Unesite ime proizvoda"
            onInput={(e) => setNewProductName(e.target.value)}
          />
        </div>
        <div className="mt-2">
          <input
            className="form-control"
            type="number"
            placeholder="Unesite cenu proizvoda"
            onInput={(e) => setNewProductPrice(e.target.value)}
          />
        </div>

        <button onClick={addNewProduct} className="btn btn-primary mt-2">
          Add new product
        </button>
      </div>
    </div>
  );
}
function calulateTax(price, tax) {
  return price + (price * tax) / 100;
}

export default Products;
