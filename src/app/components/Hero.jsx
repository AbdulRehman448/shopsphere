
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-content">

        <div className="hero-text">
          <span className="hero-label">
            PRODUCT MANAGEMENT PLATFORM
          </span>

          <h1>
            Bring Every
            <br />
            Product Into <span>Focus.</span>
          </h1>

          <p className="hero-description">
            One organized workspace to explore products, manage
            inventory, and keep your product information under control.
          </p>

          <div className="hero-actions">
            <Link href="/#products" className="primary-btn">
              Explore Catalogue
              <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/add" className="secondary-btn">
              Add a Product
            </Link>
          </div>

          <div className="hero-features">
            <span>Product discovery</span>
            <span>Inventory control</span>
            <span>Simple management</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustration of a product management workspace">

          <div className="hero-visual-top">
            <div>
              <span className="hero-visual-kicker">YOUR WORKSPACE</span>
              <h3>Product overview</h3>
            </div>

            <span className="hero-status">
              <span></span>
              Organized
            </span>
          </div>

          <div className="hero-visual-main">

            <div className="hero-visual-sidebar">
              <span className="sidebar-mark"></span>
              <span className="sidebar-line active"></span>
              <span className="sidebar-line"></span>
              <span className="sidebar-line"></span>
              <span className="sidebar-line short"></span>
            </div>

            <div className="hero-visual-workspace">

              <div className="workspace-heading">
                <div>
                  <span>OVERVIEW</span>
                  <strong>Manage your catalogue</strong>
                </div>
                <span className="workspace-menu">•••</span>
              </div>

              <div className="workspace-metrics">
                <div className="workspace-metric">
                  <span>Catalogue</span>
                  <strong>Products</strong>
                  <small>All in one place</small>
                </div>

                <div className="workspace-metric">
                  <span>Management</span>
                  <strong>Organized</strong>
                  <small>Easy to maintain</small>
                </div>
              </div>

              <div className="workspace-list-heading">
                <strong>Product categories</strong>
                <span>Browse all</span>
              </div>

              <div className="workspace-category">
                <span className="category-symbol category-one">B</span>
                <div>
                  <strong>Beauty & Care</strong>
                  <small>Product collection</small>
                </div>
                <span className="category-arrow">↗</span>
              </div>

              <div className="workspace-category">
                <span className="category-symbol category-two">E</span>
                <div>
                  <strong>Electronics</strong>
                  <small>Product collection</small>
                </div>
                <span className="category-arrow">↗</span>
              </div>

              <div className="workspace-category">
                <span className="category-symbol category-three">G</span>
                <div>
                  <strong>Groceries</strong>
                  <small>Product collection</small>
                </div>
                <span className="category-arrow">↗</span>
              </div>

            </div>
          </div>

          <div className="hero-visual-caption">
            <span className="caption-dot"></span>
            A clearer way to manage products
          </div>

          <div className="hero-decoration hero-decoration-one"></div>
          <div className="hero-decoration hero-decoration-two"></div>

        </div>

      </div>
    </section>
  );
}
