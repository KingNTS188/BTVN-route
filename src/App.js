import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";

function App() {
  return React.createElement(
    BrowserRouter,
    null,
    React.createElement(Routes, null, [
      React.createElement(Route, {
        key: "home",
        path: "/",
        element: React.createElement(Home),
      }),
      React.createElement(Route, {
        key: "list",
        path: "/products",
        element: React.createElement(ProductList),
      }),
      React.createElement(Route, {
        key: "detail",
        path: "/products/:id",
        element: React.createElement(ProductDetail),
      }),
      React.createElement(Route, {
        key: "add",
        path: "/add",
        element: React.createElement(AddProduct),
      }),
    ])
  );
}

export default App;
