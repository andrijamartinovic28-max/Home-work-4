import React from "react";
import { useState } from "react";

function Products(props) {
  console.log(props);
  let [products, setProducts] = useState({
    "Iphone 15pro": 700,
    "Iphone 16pro": 900,
    "Iphone 17pro": 1200,
  });
  let [newProductName, setNewProductName] = useState("");
  let [newProductPrice, setNewProductPrice] = useState("");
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
      let productName = productNames[product].toLowerCase();
    }
  }
  return (
    <>
      <button onClick={() => setProducts({})}>Delete products</button>
      {Object.entries(products).map(([phone, price]) => (
        <p key={phone}>
          {phone}, price: ${price} with tax: ${calulateTax(price, props.tax)}
        </p>
      ))}
      <div>
        <input
          placeholder="Unesite ime poroducta za pretragu"
          onInput={search}
        />
      </div>
      <div>
        <input
          type="text"
          placeholder="Unesite ime proizvoda"
          onInput={(e) => setNewProductName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Unesite cenu proizvoda"
          onInput={(e) => setNewProductPrice(e.target.value)}
        />
        <button onClick={addNewProduct}>Add new product</button>
      </div>
    </>
  );
}
function calulateTax(price, tax) {
  return price + (price * tax) / 100;
}

export default Products;
