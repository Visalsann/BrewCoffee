// ProductDetail.jsx
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const ProductDetail = () => {
  const { id } = useParams();
  const { Coffee } = useContext(ProductContext);
  const product = Coffee[id]; // get product by index

  if (!product) {
    return <h2 className="text-center mt-10 text-red-500">Product not found</h2>;
  }

  const getStar = (num) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FontAwesomeIcon
          key={i}
          className={i <= num ? "text-amber-300" : "text-gray-300"}
          icon={faStar}
        />
      );
    }
    return stars;
  };

  return (
    <div className="container mx-auto py-10 px-5">
      <div className="flex flex-col md:flex-row gap-10">
        
        {/* Product Image */}
        <div className="w-full md:w-1/2">
          <img className="w-full h-[400px] object-cover rounded-lg shadow-md" src={product.image} alt={product.name} />
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
          <p className="text-xl text-amber-600 font-semibold mb-3">${product.price}</p>
          <div className="flex gap-1 mb-4">{getStar(product.rating)}</div>
          <p className="text-gray-600 mb-5">
            {product.description || "No description available for this product."}
          </p>

          <button className="bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
