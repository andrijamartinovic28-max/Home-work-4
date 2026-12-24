import React from "react";

interface ProductInterface {
  [key: string]: number;
}

const products: ProductInterface = {
  "Iphone 15pro": 700,
  "Iphone 16pro": 900,
  "Iphone 17pro": 1200,
};

function Products(props) {
  console.log(props);

  return (
    <>
      {Object.entries(products).map(([phone, price]) => (
        <p key={phone}>
          {phone}, price: ${price} with tax: ${calulateTax(price, props.tax)}
        </p>
      ))}
    </>
  );
}

export default Products;

function calulateTax(price, tax): number {
  return (price * tax) / 100;
}
