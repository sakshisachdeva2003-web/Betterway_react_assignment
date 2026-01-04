export default function Cart({ cart, onRemove, onUpdateQty }) {
  if (!cart.length) return <div className="cart">Empty cart</div>;

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.quantity * i.price, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <p>{item.title}</p>
          <input
            type="number"
            value={item.quantity}
            onChange={e =>
              onUpdateQty(item.id, Number(e.target.value), item.stock)
            }
          />
          <button onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      ))}

      <hr />
      <p>Total items: {totalItems}</p>
      <p>Total price: ₹ {totalPrice.toFixed(2)}</p>
    </div>
  );
}