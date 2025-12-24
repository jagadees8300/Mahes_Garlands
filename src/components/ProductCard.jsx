import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
        className="card-img"
        onClick={() => navigate(`/product/${product.id}`)}
      />

      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>

      <button onClick={() => navigate(`/product/${product.id}`)}>
        View Details
      </button>
    </div>
  );
}

export default ProductCard;

