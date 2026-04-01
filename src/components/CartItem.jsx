import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const calculateTotal = () => cart.reduce((acc, item) => acc + (item.cost * item.quantity), 0);

    return (
        <div className="cart-page">
            <h2 className="cart-header">Your Green Sanctuary (Total: ${calculateTotal()})</h2>
            {cart.map((item, index) => (
                <div key={index} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p className="item-price">Unit Price: ${item.cost}</p>
                        <div className="cart-controls">
                            <button onClick={() => dispatch(updateQuantity({name: item.name, quantity: item.quantity - 1}))} disabled={item.quantity <= 1}>-</button>
                            <span className="quantity-label">{item.quantity}</span>
                            <button onClick={() => dispatch(updateQuantity({name: item.name, quantity: item.quantity + 1}))}>+</button>
                            <button className="delete-btn" title="Remove item" onClick={() => dispatch(removeItem(item.name))}>🗑 Remove</button>
                        </div>
                        <p className="item-total">Subtotal: ${item.cost * item.quantity}</p>
                    </div>
                </div>
            ))}
            <div className="cart-actions">
                <button className="get-started-btn secondary" onClick={onContinueShopping}>Continue Shopping</button>
                <button className="get-started-btn" onClick={() => alert('Coming Soon')}>Checkout</button>
            </div>
        </div>
    );
}

export default CartItem;