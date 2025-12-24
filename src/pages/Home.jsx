import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  return (
    <div>
      <h1 className="title">Sai Mahes Garlands 🌸</h1>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Home;
