import React, { useState } from "react";
import { AddProduct } from "./addProduct";
import { TableProduct } from "./TableProduct";

type Product = {
  key: React.Key;
  name?: string;
  price?: number;
  status?: boolean;
};

export const ProductManager = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      key: "1",
      name: "Laptop Dell XPS 13",
      price: 29990000,
      status: true,
    },
    {
      key: "2",
      name: "Chuột Logitech MX Master 35",
      price: 2490000,
      status: false,
    },
    {
      key: "3",
      name: "Bàn phím Keychorn k6",
      price: 2190000,
      status: true,
    },
  ]);

  const handleAdd = (product: Omit<Product, "key">) => {
    const newProduct = { ...product, key: (products.length + 1).toString() };
    setProducts([...products, newProduct]);
  };

  const handleDelete = (key: string) => {
    setProducts(products.filter((p) => p.key !== key));
  };

  return (
    <>
      <AddProduct></AddProduct>
      <TableProduct data={products}></TableProduct>
    </>
  );
};
