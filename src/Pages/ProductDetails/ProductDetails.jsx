import React, { useEffect, useState } from "react";
import { getProducts } from "../../Services/api";

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const id = document.location.pathname.split("/")[2];

  useEffect(() => {
    getProducts().then((data) =>
      setProduct(data.find((item) => item.id === parseInt(id))),
    );
  }, []);

  console.log(product);
  return (
    <div>
      {product && (
        <>
          {
            <div className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden">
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
              <div>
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
              </div>
            </div>
          }
        </>
      )}
    </div>
  );
};
export default ProductDetails;
