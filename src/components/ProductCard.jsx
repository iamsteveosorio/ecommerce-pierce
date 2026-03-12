import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const ProductCard = ({ product, onQuickView, onProductClick }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <article className="product-card">
      <div
        className="image-container"
        onClick={onProductClick}
        style={{ cursor: 'pointer' }}
      >
        {product.discount > 0 && (
          <span className="discount-badge">-{product.discount}%</span>
        )}
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="product-info">
        <h3 title={product.title}>{product.title}</h3>
        <p className="price">${product.price.toFixed(2)}</p>

        <div className="card-actions">
          <button className="btn-secondary" onClick={onQuickView}>
            Vista rápida
          </button>
          <button className="btn-primary" onClick={() => addToCart(product)}>
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  );
};
