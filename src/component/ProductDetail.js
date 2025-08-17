import React from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();

  return React.createElement("div", null, [
    React.createElement("h2", { key: "title" }, "Chi tiết sản phẩm"),
    React.createElement(
      "p",
      { key: "desc" },
      `Bạn đang xem sản phẩm có ID: ${id}`
    ),
    React.createElement(
      Link,
      { key: "back", to: "/products" },
      "⬅ Quay lại danh sách"
    ),
  ]);
}

export default ProductDetail;
