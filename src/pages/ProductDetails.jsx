import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="details">
      <img src={product.image} alt={product.name} className="details-img" />

      <h2>{product.name}</h2>
      <h3>₹{product.price}</h3>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetails;
