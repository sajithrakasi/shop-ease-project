
import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch,useSelector } from 'react-redux';
import { addToCart } from '../redux/features/cartSlice';
import { getProductById  } from '../api/productApi';

function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

   const dispatch = useDispatch();

const cartItems = useSelector(
    state => state.cart.cartItems
);

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
               const selectedProduct = await getProductById(id);
              setProduct(selectedProduct);

            } catch (error) {
                console.error(error);
                setError('Unable to load product');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <p className="container mt-5">Loading product...</p>;

    if (error) return <p className="container mt-5">{error}</p>;

    return (
        <div className="container mt-5">
            <div className="row">

                <div className="col-md-6">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid rounded"
                    />
                </div>

                <div className="col-md-6">

                    <h2>{product.name}</h2>

                    <h4>₹{product.price}</h4>

                    <p>
                        <del>₹{product.old_price}</del>
                    </p>

                    <p>{product.discount} OFF</p>

                    <p>⭐ {product.rating}</p>

                    <p>{product.description}</p>

                    <p>Available Stock: {product.stock}</p>

                    <div className="d-flex align-items-center gap-3 mb-3">

                        <button
                            className="btn btn-outline-secondary"
                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        >
                            -
                        </button>

                        <span>{quantity}</span>

                        <button
                            className="btn btn-outline-secondary"
                            disabled={quantity >= product.stock}
                            onClick={() => setQuantity(q => q + 1)}
                        >
                            +
                        </button>

                    </div>

                    <button
                        className="btn btn-primary me-2"
                        disabled={product.stock <= 0 || quantity > product.stock}
                        onClick={() => dispatch(addToCart({
                            ...product,
                            quantity
                        }))}
                    >
                        Add to Cart
                    </button>

                    <button
                        className="btn btn-success"
                       onClick={() => {
    const existingProduct = cartItems.find(
        item => item.id === product.id
    );

    if (!existingProduct) {
        dispatch(addToCart({
            ...product,
            quantity
        }));
    }

    navigate('/cart');
}}
                        disabled={product.stock <= 0 || quantity > product.stock}
                    >
                        Buy Now
                    </button>

                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
