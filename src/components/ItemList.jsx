import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

export default function ItemList() {

 const [items, setItems] = useState([]);
 const token = localStorage.getItem("token");

 useEffect(() => {
  axios.get("http://localhost:5000/items")
   .then(res => setItems(res.data));
 }, []);

 const addToCart = async (id) => {
  await axios.post(
   "http://localhost:5000/carts",
   { itemId: id },
   { headers: { Authorization: token } }
  );

  alert("Item added to cart");
 };

 const checkout = async () => {
  await axios.post(
   "http://localhost:5000/orders",
   {},
   { headers: { Authorization: token } }
  );

  alert("Order successful");
 };

 return (
  <div>
   <Navbar />

   <button onClick={checkout}>Checkout</button>

   <h2>Items</h2>

   {items.map(item => (
    <div key={item._id}>
     {item.name}
     <button onClick={() => addToCart(item._id)}>
      Add to Cart
     </button>
    </div>
   ))}
  </div>
 );
}
