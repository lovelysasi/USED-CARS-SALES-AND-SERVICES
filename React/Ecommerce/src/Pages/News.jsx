import React, { useState, useEffect } from 'react';

const News = () => {

  const arrival = [
    { id:1, title:"Best Deal", model:"iPhone 17", price:69999, image:"https://m.media-amazon.com/images/I/81vxWpPpgNL.jpg" },
    { id:2, title:"Best Deal", model:"iPhone 16", price:69999, image:"https://m.media-amazon.com/images/I/61pt59LW-lL._SL1200_.jpg" },
    { id:3, title:"Best Deal", model:"iPhone 15", price:69999, image:"https://m.media-amazon.com/images/I/81vxWpPpgNL.jpg" }
  ];

  const [index, setIndex] = useState(0);

  // ✅ Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % arrival.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      
      <h2>🔥 Exclusive Offers</h2>

      {/* ✅ Show one item at a time */}
      <div
        style={{
          width: "300px",
          margin: "auto",
          border: "1px solid #ccc",
          padding: "15px",
          borderRadius: "10px"
        }}
      >
        <img
          src={arrival[index].image}
          alt={arrival[index].model}
          style={{ width: "100%", height: "350px", objectFit: "cover" }}
        />

        <h3>{arrival[index].model}</h3>
        <p>₹{arrival[index].price}</p>
      </div>

    </div>
  );
};

export default News;