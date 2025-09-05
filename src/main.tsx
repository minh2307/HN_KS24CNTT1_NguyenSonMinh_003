import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "antd/dist/reset.css";
import { Header } from "./component/Header";
// import { AddProduct } from "./component/addProduct";
import { TableProduct } from "./component/TableProduct";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header></Header>
    {/* <AddProduct></AddProduct> */}
    <TableProduct></TableProduct>
  </StrictMode>
);
