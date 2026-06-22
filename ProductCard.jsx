function ProductCard({ name, price }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        width: "250px",
        borderRadius: "10px",
      }}
    >
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button>Add To Cart</button>
    </div>
  );
}

export default ProductCard;