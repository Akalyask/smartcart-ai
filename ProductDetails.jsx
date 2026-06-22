function ProductDetails() {
return (
<div style={{ padding: "20px" }}> <h1>📦 Product Details</h1>

```
  <p>This page will show complete product information.</p>

  <button onClick={() => (window.location.href = "/")}>
    ⬅ Back Home
  </button>
</div>

);
}

export default ProductDetails;
