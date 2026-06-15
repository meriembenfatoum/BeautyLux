import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container empty-state">
          <div className="empty-state__icon">🛍️</div>
          <h2>Votre panier est vide</h2>
          <p>Découvrez nos produits et ajoutez-les à votre panier.</p>
          <Link to="/shop" className="btn btn--primary">Découvrir la boutique</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-page__title">Mon panier</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item__image" />
                <div className="cart-item__info">
                  <p className="product-card__category">{item.category}</p>
                  <h3 className="cart-item__name">{item.name}</h3>
                  <p className="cart-item__price">{item.price} €</p>
                </div>
                <div className="cart-item__quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <p className="cart-item__total">{(item.price * item.quantity).toFixed(2)} €</p>
                <button
                  className="cart-item__remove"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Supprimer"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Récapitulatif</h3>
            <div className="cart-summary__row">
              <span>Sous-total</span>
              <span>{totalPrice.toFixed(2)} €</span>
            </div>
            <div className="cart-summary__row">
              <span>Livraison</span>
              <span>{totalPrice >= 50 ? 'Gratuite' : '4,90 €'}</span>
            </div>
            <div className="cart-summary__total">
              <span>Total</span>
              <span>{(totalPrice + (totalPrice >= 50 ? 0 : 4.9)).toFixed(2)} €</span>
            </div>
            <button className="btn btn--primary cart-summary__checkout">
              Passer la commande
            </button>
            <button className="cart-summary__clear" onClick={clearCart}>
              Vider le panier
            </button>
            <Link to="/shop" className="cart-summary__continue">
              ← Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
