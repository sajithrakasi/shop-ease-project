
import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');
        setLoading(true);

        try {

            const response = await axios.post(
                'http://localhost:5000/api/auth/login',
                formData
            );

            // Save login details for this browser tab session
            sessionStorage.setItem('token', response.data.token);
            sessionStorage.setItem(
                'user',
                JSON.stringify(response.data.user)
            );

            alert('Login successful!');

            // Redirect based on user role
            if (response.data.user.role === 'admin') {
                navigate('/admin/products');
            } else {
                navigate('/home');
            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                'Login failed. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-5 col-lg-4">

                    <div className="card shadow border-0 p-4">

                        <div className="text-center mb-4">

                            <h2 className="fw-bold">
                                Welcome Back!
                            </h2>

                            <p className="text-muted">
                                Login to your ShopEase account
                            </p>

                        </div>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-dark w-100 mt-3"
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </button>

                        </form>

                        <div className="text-center mt-4">

                            <p className="mb-0">
                                Don't have an account?{' '}
                                <Link to="/register">
                                    Register
                                </Link>
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
