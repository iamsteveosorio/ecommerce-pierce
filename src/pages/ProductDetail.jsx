import { useState, useEffect, useContext } from 'react';
import { useProducts } from '../hooks/useProducts';
import { CartContext } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail = ({ productId, onBack, onNavigate }) => {
  const { products, loading } = useProducts();
  const { addToCart } = useContext(CartContext);

  const product = products.find((p) => p.id === productId);

  const [stock, setStock] = useState(0);

  useEffect(() => {
    if (product) {
      setStock(Math.floor(Math.random() * 10) + 5);

      const interval = setInterval(() => {
        setStock((prev) => (prev > 1 ? prev - 1 : prev));
      }, 15000);

      return () => clearInterval(interval);
    }
  }, [product]);

  const mockReviews = [
    {
      id: 1,
      user: 'Juan Pérez',
      rating: 5,
      comment: 'Excelente calidad, justo lo que esperaba.',
    },
    {
      id: 2,
      user: 'María Gómez',
      rating: 4,
      comment: 'Muy bueno, pero el envío tardó un poco.',
    },
    {
      id: 3,
      user: 'Carlos Ruiz',
      rating: 5,
      comment: '10/10. Definitivamente compraré de nuevo.',
    },
  ];

  if (loading) return <div className="loader">Cargando detalle...</div>;
  if (!product) return <div>Producto no encontrado</div>;

  const recommended = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-detail-page">
      <button className="btn-back" onClick={onBack}>
        ← Volver al catálogo
      </button>

      <div className="detail-container">
        <div className="detail-image-box">
          {product.discount > 0 && (
            <span className="discount-badge large">-{product.discount}%</span>
          )}
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail-info-box">
          <h2>{product.title}</h2>
          <p className="category-label">{product.category}</p>
          <p className="detail-price">${product.price.toFixed(2)}</p>

          <div className="stock-indicator">
            <span className={stock < 5 ? 'low-stock' : 'in-stock'}>
              {stock < 5
                ? `¡Solo quedan ${stock} unidades!`
                : `Stock disponible: ${stock}`}
            </span>
          </div>

          <p className="detail-description">{product.description}</p>

          <button
            className="btn-primary btn-large"
            onClick={() => addToCart(product)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>

      {recommended.length > 0 && (
        <div className="recommended-section">
          <h3>Productos Recomendados</h3>
          <div className="slider-container">
            {recommended.map((p) => (
              <div key={p.id} className="slider-item">
                <ProductCard product={p} onQuickView={() => onNavigate(p.id)} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="reviews-section">
        <h3>Reseñas de Clientes</h3>
        <div className="reviews-grid">
          {mockReviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <strong>{review.user}</strong>
                <span className="stars">{'⭐'.repeat(review.rating)}</span>
              </div>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
