import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return React.createElement("div", null, [
    React.createElement("h1", { key: "title" }, "Trang chủ"),
    React.createElement("nav", { key: "nav" }, [
      React.createElement(
        Link,
        { key: "list", to: "/products" },
        "Danh sách sản phẩm"
      ),
      " | ",
      React.createElement(Link, { key: "add", to: "/add" }, "Thêm sản phẩm"),
    ]),
  ]);
}

export default Home;
