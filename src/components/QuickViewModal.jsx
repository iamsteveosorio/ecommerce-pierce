import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useContext(CartContext);

  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>

        <div className="modal-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="modal-details">
          <h2>{product.title}</h2>
          <p className="modal-price">${product.price.toFixed(2)}</p>
          <p className="modal-description">{product.description}</p>

          <button
            className="btn-primary"
            onClick={() => {
              addToCart(product);
              onClose();
            }}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
};
