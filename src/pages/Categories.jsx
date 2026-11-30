
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productApi';

function Categories() {

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    const fetchCategories = async () => {
      try {
        const products = await getProducts();

        const categoryList = [
          ...new Set(
            products
              .map(product => product.category?.trim())
              .filter(category => category)
          )
        ];

        setCategories(categoryList);

      } catch (error) {
        setError('Unable to load categories.');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();

  }, []);

  if (loading) {
    return <h3 className="text-center mt-5">Loading categories...</h3>;
  }

  if (error) {
    return <h3 className="text-center text-danger mt-5">{error}</h3>;
  }

  return (
    <div className="container py-5">

      <h2 className="text-center mb-2">Shop by Category</h2>

      <p className="text-center text-muted mb-5">
        Explore products from your favourite categories
      </p>

      <div className="row">

        {categories.length > 0 ? (
          categories.map((category) => (

            <div className="col-md-4 col-sm-6 mb-4" key={category}>

              <div className="card h-100 shadow-sm text-center p-4">

                <h3 className="mb-3">{category}</h3>

                <p className="text-muted">
                  Explore our {category} collection
                </p>

                <Link
                  to={`/shop?category=${encodeURIComponent(category)}`}
                  className="btn btn-dark mt-auto"
                >
                  Explore Products
                </Link>

              </div>

            </div>

          ))
        ) : (
          <h4 className="text-center">No categories available</h4>
        )}

      </div>

    </div>
  );
}

export default Categories;
