import React from "react";
import { useNavigate } from "react-router-dom";

const Product = ({ product, index }) => {
  const navigate = useNavigate();
  const handleClick = (id) => {
    navigate(`product/${id}`);
  };
  return (
    <div
      className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden"
      style={{
        width: "100%",
        maxWidth: "100%",
      }}
    >
      <div className="p-2 text-center">
        <img
          src={product.image}
          alt={product.title}
          className="img-fluid"
          style={{
            height: "180px",
            objectFit: "contain",
            width: "100%",
          }}
        />
      </div>

      <div
        className="card-body d-flex flex-column"
        style={{
          overflowWrap: "break-word",
          wordBreak: "break-word",
        }}
      >
        <h6
          className="card-title"
          style={{
            fontSize: "14px",
            minHeight: "40px",
            overflow: "hidden",
          }}
        >
          {product.title}
        </h6>

        <p
          className="card-text text-muted"
          style={{
            fontSize: "12px",
            flexGrow: 1,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {product.description}
        </p>

        <p className="fw-bold text-primary mb-2">₹ {product.price}</p>

        <button
          className="btn btn-primary w-100"
          onClick={() => handleClick(product.id)}
        >
          View
        </button>
      </div>
    </div>
  );
};

export default Product;
