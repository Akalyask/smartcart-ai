function Checkout() {
return (
<div
style={{
padding: "30px",
maxWidth: "500px",
margin: "auto",
}}
> <h1>💳 Checkout</h1>

```
  <input
    type="text"
    placeholder="Full Name"
    style={{
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
    }}
  />

  <input
    type="text"
    placeholder="Address"
    style={{
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
    }}
  />

  <input
    type="text"
    placeholder="Phone Number"
    style={{
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
    }}
  />

  <button
    style={{
      background: "#2563eb",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    Place Order
  </button>
</div>
```

);
}

export default Checkout;
