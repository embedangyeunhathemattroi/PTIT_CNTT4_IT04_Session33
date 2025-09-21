import React, { useState } from "react";
import { useDispatch } from "react-redux";
import Cake from "../images/Cake (1).jpg";
import Hamburger from "../images/Hamburger.jpg";
import Bread from "../images/bread.jpg";
import Pizza from "../images/pizza.jpg";

type Product = {
  id: number;
  title: string;
  image: string;
  content: string;
  price: number;
  stock: number;
  quantity: number;
};

const data: Omit<Product, "quantity">[] = [
  { id: 1, title: "Pizza", image: Pizza, content: "Delicious pizza", price: 30, stock: 5 },
  { id: 2, title: "Hamburger", image: Hamburger, content: "Juicy hamburger", price: 15, stock: 10 },
  { id: 3, title: "Bread", image: Bread, content: "Freshly baked bread", price: 20, stock: 20 },
  { id: 4, title: "Cake", image: Cake, content: "Sweet cake", price: 10, stock: 15 },
];

export default function ListProduct() {
  const [products, setProducts] = useState<Product[]>(data.map((p) => ({ ...p, quantity: 1 })));
  const dispatch = useDispatch();

  const handleQuantityChange = (id: number, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(1, p.quantity + delta) } : p
      )
    );
  };

  const addToCart = (product: Product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { product, stock: product.stock, quantity: product.quantity },
    });
  };

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-primary">
        <div className="panel-heading">
          <h1 className="panel-title">List Products</h1>
        </div>
        <div className="panel-body" id="list-product">
          {products.map((item) => (
            <div className="media product" key={item.id} style={{ marginBottom: "20px" }}>
              <div className="media-left">
                <img className="media-object" src={item.image} alt={item.title} width={100} />
              </div>
              <div className="media-body">
                <h4 className="media-heading">{item.title}</h4>
                <p>{item.content}</p>
                <p><b>Price: {item.price} USD</b></p>
                <p>Stock: {item.stock}</p>

                <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                  <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.id, +1)}>+</button>
                </div>

                <button
                  style={{ marginTop: "10px" }}
                  className="btn btn-success"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
