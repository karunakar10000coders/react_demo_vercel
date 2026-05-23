import React, { useEffect, useState } from "react";
import { getProducts } from "../../Services/api";
import Product from "../../Pages/Product/Product";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);
  console.log(products);
  return (
    <div className="container-fluid overflow-hidden">
      <div className="row g-3">
        {products.length > 0 &&
          products.map((product, index) => (
            <div key={index} className="col-6 col-sm-4 col-md-3 col-lg-2">
              <div
                className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden"
                style={{
                  width: "100%",
                  maxWidth: "100%",
                }}
              >
                <div
                  className="card-body p-2"
                  style={{
                    overflowWrap: "break-word",
                    wordBreak: "break-word",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      overflow: "hidden",
                    }}
                  >
                    <Product product={product} index={index} />
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Products;
