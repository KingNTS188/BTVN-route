import React from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const products = [
    { id: 1, name: "iPhone 15" },
    { id: 2, name: "Samsung Galaxy S24" },
    { id: 3, name: "Xiaomi Redmi 13" },
  ];

  return React.createElement("div", null, [
    React.createElement("h2", { key: "title" }, "Danh sách sản phẩm"),
    React.createElement(
      "ul",
      { key: "list" },
      products.map((p) =>
        React.createElement(
          "li",
          { key: p.id },
          React.createElement(Link, { to: `/products/${p.id}` }, p.name)
        )
      )
    ),
  ]);
}

export default ProductList;
