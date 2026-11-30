
import ProductCard from '../components/ProductCard';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productApi';

function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Unable to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <span className="offer-label">
                ✨ Special Offer
              </span>

              <h1 className="hero-title">
                Big Savings,
                <br />
                <span>Better Shopping!</span>
              </h1>

              <p className="hero-description">
                Discover amazing deals on your favorite products.
                Shop now and enjoy exclusive discounts!
              </p>

              <button className="btn shop-btn">
                Shop Now →
              </button>

              <h5 className="discount-text mt-4">
                🏷️ Up to 50% OFF
              </h5>
            </div>

            <div className="col-md-6 text-center">
              <div className="hero-image-placeholder">
                🛍️
                <h3>Happy Shopping!</h3>
                <p>Exclusive Deals Just For You</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section container">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Featured Products</h2>
        </div>

        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="row">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </section>
    </>
  );
}

export default Home;
