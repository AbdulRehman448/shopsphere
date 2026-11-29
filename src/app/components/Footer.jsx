
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="container footer-content">

        <div className="footer-brand-section">
          <Link
            href="/"
            className="brand footer-brand"
            aria-label="ShopSphere home"
          >
            <Image
              src="/shopsphere-logo.png"
              alt=""
              className="footer-brand-logo"
              width={2172}
              height={724}
              sizes="220px"
            />
          </Link>

          <p className="footer-description">
            A smarter workspace for discovering, organizing,
            and managing products. Everything in one place.
          </p>
        </div>

        <div className="footer-navigation">
          <h4>Navigation</h4>
          <Link href="/">Home</Link>
          <Link href="/#products">Product Catalogue</Link>
          <Link href="/add">Add Product</Link>
        </div>

        <div className="footer-project">
          <h4>About the Project</h4>
          <p>
            A product management application developed as part
            of the Full Stack Web Development Lab.
          </p>
          <span className="footer-project-label">
            Built with Next.js & REST API
          </span>
        </div>

      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} ShopSphere. All rights reserved.
        </p>

        <p>
          Product Management System
        </p>
      </div>

    </footer>
  );
}
