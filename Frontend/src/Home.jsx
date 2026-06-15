import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { products } from './data/products';

const categories = [
  {
    name: 'Maquillage',
    count: '120+ produits',
    image: '/images/categories/maquillage.jpg?v=2',
  },
  {
    name: 'Parfums',
    count: '45+ fragrances',
    image: '/images/categories/parfums.jpg?v=2',
  },
  {
    name: 'Soins',
    count: '80+ soins',
    image: '/images/categories/soins.jpg?v=2',
  },
  {
    name: 'Cheveux',
    count: '60+ produits',
    image: '/images/categories/cheveux.jpg?v=2',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Cliente fidèle',
    text: 'La qualité des produits est exceptionnelle. Mon rouge à lèvres tient toute la journée sans sécher mes lèvres.',
    initial: 'S',
  },
  {
    name: 'Léa D.',
    role: 'Influenceuse beauté',
    text: 'BeautyLux est devenu mon site préféré. Livraison rapide, emballage soigné et service client au top.',
    initial: 'L',
  },
  {
    name: 'Amira K.',
    role: 'Cliente depuis 2024',
    text: 'Le sérum vitamine C a transformé ma peau en quelques semaines. Je recommande à 100% !',
    initial: 'A',
  },
];

const Home = () => (
  <>
    <section className="hero">
      <div
        className="hero__bg"
        style={{ backgroundImage: "url('/images/categories/parfums.jpg?v=2')" }}
      />
      <div className="hero__overlay" />
      <div className="hero__content">
        <span className="hero__badge">Collection Printemps 2026</span>
        <h1 className="hero__title">
          Révélez votre <em>beauté</em> naturelle
        </h1>
        <p className="hero__subtitle">
          Découvrez notre sélection de cosmétiques haut de gamme,
          formulés avec des ingrédients nobles pour un éclat incomparable.
        </p>
        <div className="hero__buttons">
          <Link to="/shop" className="btn btn--primary">Découvrir la boutique</Link>
          <Link to="/shop" className="btn btn--outline">Voir les nouveautés</Link>
        </div>
      </div>
    </section>

    <section className="features">
      <div className="container">
        <div className="features__grid">
          <div className="feature">
            <div className="feature__icon">🚚</div>
            <div className="feature__text">
              <strong>Livraison gratuite</strong>
              <span>Dès 50 € d'achat</span>
            </div>
          </div>
          <div className="feature">
            <div className="feature__icon">✨</div>
            <div className="feature__text">
              <strong>100% authentique</strong>
              <span>Produits certifiés</span>
            </div>
          </div>
          <div className="feature">
            <div className="feature__icon">↩️</div>
            <div className="feature__text">
              <strong>Retours gratuits</strong>
              <span>Sous 30 jours</span>
            </div>
          </div>
          <div className="feature">
            <div className="feature__icon">💬</div>
            <div className="feature__text">
              <strong>Conseils experts</strong>
              <span>Chat beauté 7j/7</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="categories">
      <div className="container">
        <div className="section-header">
          <p className="section-header__label">Explorer</p>
          <h2 className="section-header__title">Nos catégories</h2>
          <p className="section-header__desc">
            Trouvez les produits parfaits pour votre routine beauté
          </p>
        </div>
        <div className="categories__grid">
          {categories.map((cat) => (
            <Link
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              key={cat.name}
              className="category-card"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/product-placeholder.svg';
                }}
              />
              <div className="category-card__overlay">
                <div>
                  <div className="category-card__name">{cat.name}</div>
                  <div className="category-card__count">{cat.count}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="popular-products">
      <div className="container">
        <div className="section-header">
          <p className="section-header__label">Tendances</p>
          <h2 className="section-header__title">Produits populaires</h2>
          <p className="section-header__desc">
            Les coups de cœur de nos clientes, plébiscités par des milliers d'avis
          </p>
        </div>
        <div className="products-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>

    <div className="banner-cta">
      <div className="banner-cta__content">
        <p className="banner-cta__label">Offre exclusive</p>
        <h2 className="banner-cta__title">-20% sur votre première commande</h2>
        <p className="banner-cta__desc">
          Inscrivez-vous à notre newsletter et recevez un code promo
          ainsi que nos conseils beauté personnalisés.
        </p>
        <Link to="/shop" className="btn btn--primary">Profiter de l'offre</Link>
      </div>
      <div className="banner-cta__image">
        <img
          src="/images/categories/soins.jpg?v=2"
          alt="Collection beauté"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/product-placeholder.svg';
          }}
        />
      </div>
    </div>

    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <p className="section-header__label">Avis clients</p>
          <h2 className="section-header__title">Elles nous font confiance</h2>
        </div>
        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card">
              <div className="testimonial-card__stars">★★★★★</div>
              <p className="testimonial-card__text">"{t.text}"</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{t.initial}</div>
                <div>
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Home;
