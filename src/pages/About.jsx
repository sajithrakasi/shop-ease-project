
import { Link } from 'react-router-dom';

function About() {

  return (
    <div>

      {/* About Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center py-4">

          <h1 className="display-4 fw-bold">
            About ShopEase
          </h1>

          <p className="lead mt-3">
            Making your shopping experience simple, smart and convenient.
          </p>

        </div>
      </section>


      {/* About Content */}
      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-md-6 mb-4">

            <h2 className="fw-bold mb-3">
              Welcome to ShopEase
            </h2>

            <p className="text-muted">
              ShopEase is an online shopping platform designed
              to make shopping easier and more convenient.
              Discover quality products across different
              categories at competitive prices.
            </p>

            <p className="text-muted">
              From electronics and fashion to everyday
              accessories, we bring your favourite products
              together in one place.
            </p>

            <Link to="/shop" className="btn btn-dark mt-3">
              Start Shopping
            </Link>

          </div>

          <div className="col-md-6">

            <div className="bg-light rounded shadow-sm p-5 text-center">

              <h1 className="display-1">🛍️</h1>

              <h3 className="fw-bold mt-3">
                Shop Smart. Shop Easy.
              </h3>

              <p className="text-muted">
                Your shopping journey starts here.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* Our Highlights */}
      <section className="bg-light py-5">

        <div className="container">

          <h2 className="text-center fw-bold mb-5">
            Why Choose ShopEase?
          </h2>

          <div className="row text-center">

            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100 p-4">
                <h1>🚚</h1>
                <h4>Easy Shopping</h4>
                <p className="text-muted">
                  Browse products and shop conveniently online.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100 p-4">
                <h1>🔒</h1>
                <h4>Secure Experience</h4>
                <p className="text-muted">
                  We aim to provide a safe and reliable shopping experience.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow-sm h-100 p-4">
                <h1>💬</h1>
                <h4>Customer Support</h4>
                <p className="text-muted">
                  We're here to help with your shopping questions.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* Call to Action */}
      <section className="container text-center py-5">

        <h2 className="fw-bold">
          Ready to Explore?
        </h2>

        <p className="text-muted">
          Discover products you'll love.
        </p>

        <Link to="/shop" className="btn btn-dark px-4">
          Explore Shop
        </Link>

      </section>

    </div>
  );
}

export default About;
