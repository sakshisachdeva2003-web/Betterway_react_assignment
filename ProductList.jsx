import ProductCard from "./ProductCard";
import { memo } from "react";

function ProductList({ products, cart, onAdd }) {
  if (!products.length) return <p>No products found</p>;

  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          cart={cart}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}

export default memo(ProductList);