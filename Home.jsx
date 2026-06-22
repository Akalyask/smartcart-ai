import { useEffect, useState } from "react";

function Home() {
const [products, setProducts] = useState([]);
const [search, setSearch] = useState("");
const [cartItems, setCartItems] = useState([]);
const [wishlistCount, setWishlistCount] = useState(0);
const [darkMode, setDarkMode] = useState(false);
const [category, setCategory] = useState("all");

useEffect(() => {
fetch("https://fakestoreapi.com/products")
.then((res) => res.json())
.then((data) => setProducts(data))
.catch((err) => console.log(err));
}, []);

const filteredProducts = products
.filter((product) =>
product.title.toLowerCase().includes(search.toLowerCase())
)
.filter((product) =>
category === "all" ? true : product.category === category
);

const addToCart = (product) => {
const updatedCart = [...cartItems, product];
setCartItems(updatedCart);
localStorage.setItem("cart", JSON.stringify(updatedCart));
};

return (
<div
style={{
padding: "20px",
minHeight: "100vh",
background: darkMode
? "#0f172a"
: "linear-gradient(135deg, #dbeafe, #bfdbfe, #93c5fd)",
color: darkMode ? "white" : "black",
}}
>
<h1 style={{ textAlign: "center" }}>🛍️ SmartCart AI</h1>

  <p style={{ textAlign: "center" }}>
    AI Powered Smart Shopping 🚀
  </p>

  <div style={{ textAlign: "center", marginBottom: "15px" }}>
    <h3
      style={{ cursor: "pointer" }}
      onClick={() => (window.location.href = "/cart")}
    >
      🛒 Cart: {cartItems.length}
    </h3>

    <h3>❤️ Wishlist: {wishlistCount}</h3>

    <button onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  </div>

  <div style={{ textAlign: "center" }}>
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "10px",
        width: "250px",
        borderRadius: "8px",
      }}
    />
  </div>

  <div style={{ textAlign: "center", margin: "15px" }}>
    <button onClick={() => setCategory("all")}>All</button>
    <button onClick={() => setCategory("electronics")}>
      Electronics
    </button>
    <button onClick={() => setCategory("jewelery")}>
      Jewelry
    </button>
  </div>

  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      justifyContent: "center",
    }}
  >
    {filteredProducts.map((product) => (
      <div
        key={product.id}
        style={{
          width: "250px",
          padding: "15px",
          borderRadius: "10px",
          background: "white",
          color: "black",
          textAlign: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: "120px",
            height: "120px",
            objectFit: "contain",
          }}
        />

        <h4>{product.title.slice(0, 40)}...</h4>

        <p>₹ {product.price}</p>

        <p>⭐ {product.rating?.rate}</p>

        <button onClick={() => addToCart(product)}>
          🛒 Add To Cart
        </button>

        <button
          onClick={() =>
            setWishlistCount(wishlistCount + 1)
          }
          style={{ marginLeft: "10px" }}
        >
          ❤️ Wishlist
        </button>
      </div>
    ))}
  </div>

  <div style={{ textAlign: "center", marginTop: "30px" }}>
    <h3>🛍️ SmartCart AI © 2026</h3>
  </div>
</div>
);
}

export default Home;
