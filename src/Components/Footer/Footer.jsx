import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-4">
      <p className="mb-1">© 2026 MyStore. All Rights Reserved.</p>

      <div className="d-flex justify-content-center gap-3">
        <a href="#" className="text-light text-decoration-none">
          Home
        </a>

        <a href="#" className="text-light text-decoration-none">
          Products
        </a>

        <a href="#" className="text-light text-decoration-none">
          Contact
        </a>
      </div>
    </footer>
  );
};

export default Footer;
