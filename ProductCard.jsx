import { memo } from "react";

function ProductCard({ product, cart, onAdd }) {
  const inCart = cart.find(item => item.id === product.id);

  return (
    <div className="card">
      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>
      <p>{product.category}</p>
      <p>{product.stock > 0 ? "In Stock" : "Out of Stock"}</p>

      <button disabled={!product.stock} onClick={() => onAdd(product)}>
        Add to Cart
      </button>

      {inCart && <p>In cart: {inCart.quantity}</p>}
    </div>
  );
}

export default memo(ProductCard);