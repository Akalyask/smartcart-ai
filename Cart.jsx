function Cart() {
return (
<div style={{ padding: "20px" }}> <h1>🛒 Cart Page</h1>


  <p>Your cart items will appear here.</p>

  <button onClick={() => (window.location.href = "/")}>
    ⬅ Back Home
  </button>
</div>

);
}

export default Cart;

