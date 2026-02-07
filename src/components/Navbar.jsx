import React from "react";
import axios from "axios";

export default function Navbar() {

 const token = localStorage.getItem("token");

 const logout = async () => {
    const token = localStorage.getItem("token");
  
    await axios.post(
      "http://localhost:5000/users/logout",
      {},
      { headers: { Authorization: token } }
    );
  
    localStorage.removeItem("token");
    window.location.reload();
  };
  

 const viewCart = async () => {
  const res = await axios.get(
   "http://localhost:5000/carts",
   { headers: { Authorization: token } }
  );

  alert(JSON.stringify(res.data, null, 2));
 };

 const viewOrders = async () => {
  const res = await axios.get(
   "http://localhost:5000/orders",
   { headers: { Authorization: token } }
  );

  alert(JSON.stringify(res.data, null, 2));
 };

 return (
  <div style={{ marginBottom: "20px" }}>
   <button onClick={viewCart}>Cart</button>
   <button onClick={viewOrders}>Order History</button>
   <button onClick={logout}>Logout</button>
  </div>
 );
}
