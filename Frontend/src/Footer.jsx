import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__grid">
        <div>
          <div className="footer__brand">Beauty<span>Lux</span></div>
          <p className="footer__desc">
            Votre destination beauté premium. Des cosmétiques soigneusement sélectionnés
            pour sublimer votre éclat naturel.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Pinterest">PT</a>
            <a href="#" aria-label="TikTok">TK</a>
          </div>
        </div>

        <div>
          <h4 className="footer__title">Boutique</h4>
          <ul className="footer__links">
            <li><Link to="/shop">Nouveautés</Link></li>
            <li><Link to="/shop">Maquillage</Link></li>
            <li><Link to="/shop">Parfums</Link></li>
            <li><Link to="/shop">Soins visage</Link></li>
            <li><Link to="/shop">Promotions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer__title">Aide</h4>
          <ul className="footer__links">
            <li><a href="#">Mon compte</a></li>
            <li><a href="#">Suivi de commande</a></li>
            <li><a href="#">Livraison</a></li>
            <li><a href="#">Retours</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>

        <div className="footer__newsletter">
          <h4 className="footer__title">Newsletter</h4>
          <p>Recevez nos offres exclusives et conseils beauté.</p>
          <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              className="footer__input"
              placeholder="Votre email"
              aria-label="Adresse email"
            />
            <button type="submit" className="footer__submit">S'inscrire</button>
          </form>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2026 BeautyLux. Tous droits réservés.</span>
        <span>Conditions · Confidentialité · Cookies</span>
      </div>
    </div>
  </footer>
);

export default Footer;
