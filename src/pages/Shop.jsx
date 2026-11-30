
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productApi';
import ProductCard from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';

function Shop() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Always call hooks at the top level
 const [searchParams] = useSearchParams();

const selectedCategory = searchParams.get('category');

const filteredProducts = selectedCategory
  ? products.filter(
      product =>
        product.category?.trim().toLowerCase() ===
        selectedCategory.trim().toLowerCase()
    )
  : products;

  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

  }, []);

  if (loading) {
    return <h3 className="text-center mt-5">Loading products...</h3>;
  }

  if (error) {
    return <h3 className="text-center text-danger mt-5">{error}</h3>;
  }

  return (
    <div className="container py-5">

      <h2 className="text-center mb-2">Our Shop</h2>

      <p className="text-center text-muted mb-4">
        Explore our latest products
      </p>

      <div className="row">

  {filteredProducts.length > 0 ? (
    filteredProducts.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
      />
    ))
  ) : (
    <div className="col-12 text-center">
      <h4>No products found in this category.</h4>

      <Link to="/shop" className="btn btn-dark mt-3">
        View All Products
      </Link>
    </div>
  )}

</div>

    </div>
  );
}

export default Shop;
