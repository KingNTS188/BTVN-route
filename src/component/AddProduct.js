import React from "react";
import { Link } from "react-router-dom";

function AddProduct() {
  return React.createElement("div", null, [
    React.createElement("h2", { key: "title" }, "Thêm sản phẩm mới"),
    React.createElement("form", { key: "form" }, [
      React.createElement("input", {
        key: "input",
        type: "text",
        placeholder: "Tên sản phẩm",
      }),
      React.createElement("button", { key: "btn", type: "submit" }, "Thêm"),
    ]),
    React.createElement("br", { key: "br" }),
    React.createElement(Link, { key: "home", to: "/" }, "⬅ Về trang chủ"),
  ]);
}

export default AddProduct;
