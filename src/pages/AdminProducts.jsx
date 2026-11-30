
import React, { useEffect, useState } from 'react';

import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
} from '../api/productApi';

function AdminProducts() {

    const initialForm = {
        name: '',
        description: '',
        price: '',
        old_price: '',
        discount: '',
        rating: '',
        stock: '',
        category: '',
        image: ''
    };

    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.error(error);
            setMessage('Unable to load products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            ...form,
            price: Number(form.price),
            old_price: form.old_price === ''
                ? null : Number(form.old_price),
            rating: form.rating === ''
                ? 0 : Number(form.rating),
            stock: form.stock === ''
                ? 0 : Number(form.stock)
        };

        try {
            if (editId) {
                await updateProduct(editId, productData);
                setMessage('Product updated successfully!');
            } else {
                await createProduct(productData);
                setMessage('Product added successfully!');
            }

            setForm(initialForm);
            setEditId(null);
            await fetchProducts();

        } catch (error) {
            console.error(error);
            setMessage('Product operation failed');
        }
    };

    const handleEdit = (product) => {
        setEditId(product.id);

        setForm({
            name: product.name || '',
            description: product.description || '',
            price: product.price ?? '',
            old_price: product.old_price ?? '',
            discount: product.discount || '',
            rating: product.rating ?? '',
            stock: product.stock ?? '',
            category: product.category || '',
            image: product.image || ''
        });

        window.scrollTo(0, 0);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this product?'
        );

        if (!confirmDelete) return;

        try {
            await deleteProduct(id);
            setMessage('Product deleted successfully!');
            await fetchProducts();
        } catch (error) {
            console.error(error);
            setMessage('Unable to delete product');
        }
    };

    const handleCancel = () => {
        setForm(initialForm);
        setEditId(null);
        setMessage('');
    };

    return (
        <div className="container mt-5 mb-5">

            <h2 className="mb-4">Admin - Manage Products</h2>

            {message && (
                <div className="alert alert-info">
                    {message}
                </div>
            )}

            {/* Product Form */}
            <div className="card p-4 mb-5">

                <h4 className="mb-3">
                    {editId ? 'Edit Product' : 'Add New Product'}
                </h4>

                <form onSubmit={handleSubmit}>

                    {[
                        ['name', 'Product Name'],
                        ['description', 'Description'],
                        ['price', 'Price'],
                        ['old_price', 'Old Price'],
                        ['discount', 'Discount'],
                        ['rating', 'Rating'],
                        ['stock', 'Stock'],
                        ['category', 'Category'],
                        ['image', 'Image URL']
                    ].map(([name, label]) => (
                        <div className="mb-3" key={name}>

                            <label className="form-label">
                                {label}
                            </label>

                            <input
                                type={
                                    ['price', 'old_price', 'rating', 'stock'].includes(name)
                                        ? 'number' : 'text'
                                }
                                step={
                                    ['price', 'old_price', 'rating'].includes(name)
                                        ? '0.01' : undefined
                                }
                                min={
                                    ['price', 'old_price', 'rating', 'stock'].includes(name)
                                        ? '0' : undefined
                                }
                                name={name}
                                className="form-control"
                                value={form[name]}
                                onChange={handleChange}
                                required={['name', 'price'].includes(name)}
                            />

                        </div>
                    ))}

                    <button type="submit" className="btn btn-primary me-2">
                        {editId ? 'Update Product' : 'Add Product'}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    )}

                </form>
            </div>

            {/* Product List */}
            <h4 className="mb-3">Product List</h4>

            {loading ? (
                <p>Loading products...</p>
            ) : (
                <div className="table-responsive">

                    <table className="table table-bordered table-striped">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {products.map((product) => (
                                <tr key={product.id}>

                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>₹{product.price}</td>
                                    <td>{product.stock}</td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => handleEdit(product)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(product.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                    {products.length === 0 && (
                        <p>No products available.</p>
                    )}

                </div>
            )}

        </div>
    );
}

export default AdminProducts;
