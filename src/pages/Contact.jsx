
import { useState } from 'react';
import axios from 'axios';

function Contact() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();
        setStatus('');
        setLoading(true);

        try {

            const response = await axios.post(
                'http://localhost:5000/api/contact',
                formData
            );

            setStatus(response.data.message);

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });

        } catch (error) {

            setStatus(
                error.response?.data?.message ||
                'Something went wrong. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <section className="bg-dark text-white text-center py-5">
                <div className="container">
                    <h1 className="fw-bold">Contact Us</h1>
                    <p className="lead">
                        We'd love to hear from you!
                    </p>
                </div>
            </section>

            <div className="container py-5">

                <div className="row">

                    <div className="col-md-5 mb-4">

                        <h2 className="fw-bold mb-4">
                            Get in Touch
                        </h2>

                        <p className="text-muted">
                            Have a question about our products or
                            your shopping experience? Send us a message.
                        </p>

                        <h5 className="mt-4">📧 Email</h5>
                        <p className="text-muted">
                            support@shopease.com
                        </p>

                        <h5>📍 Location</h5>
                        <p className="text-muted">
                            Coimbatore, Tamil Nadu, India
                        </p>

                    </div>

                    <div className="col-md-7">

                        <div className="card shadow-sm border-0 p-4">

                            <h3 className="fw-bold mb-4">
                                Send a Message
                            </h3>

                            {status && (
                                <div className="alert alert-info">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        name="subject"
                                        className="form-control"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Message
                                    </label>

                                    <textarea
                                        name="message"
                                        className="form-control"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-dark w-100"
                                    disabled={loading}
                                >
                                    {loading ? 'Sending...' : 'Send Message'}
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Contact;
