import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { useState } from "react";
import AppContext from "../Context/Context";
import axios from "../axios";
import { toast } from "react-toastify";

const Product = () => {
  const { id } = useParams();
  const { data, addToCart, removeFromCart, cart, refreshData } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `${baseUrl}/api/product/${id}`
        );
        setProduct(response.data);
        console.log(response.data);
        if (response.data.imageName) {
          fetchImage();
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    const fetchImage = async () => {
      const response = await axios.get(
        `${baseUrl}/api/product/${id}/image`,
        { responseType: "blob" }
      );
      setImageUrl(URL.createObjectURL(response.data));
    };
    fetchProduct();
  }, [id]);

  const deleteProduct = async () => {
    try {
      await axios.delete(`${baseUrl}/api/product/${id}`);
      removeFromCart(id);
      console.log("Product deleted successfully");
      toast.success("Product deleted successfully");
      refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleEditClick = () => {
    navigate(`/product/update/${id}`);
  };

  const handlAddToCart = () => {
    addToCart(product);
    toast.success("Product added to cart");
  };

  if (!product) {
    return (
      <div className="container mt-5 pt-5">
        <div className="d-flex justify-content-center align-items-center" style={{ height: "400px" }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Product Image Section */}
        <div className="md:w-1/2 p-8 lg:p-12 bg-gray-50 flex items-center justify-center relative">
          <img
            src={imageUrl || 'fallback-here'}
            alt={product.name}
            className="object-contain max-h-[500px] w-full mix-blend-multiply filter hover:scale-105 transition-transform duration-500"
          />
          {!product.productAvailable && (
            <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
              <span className="bg-gray-900 text-white font-bold tracking-widest uppercase px-6 py-2 rounded-full">Unavailable</span>
            </div>
          )}
        </div>

        {/* Product Details Section */}
        <div className="md:w-1/2 p-8 lg:p-12 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                {product.category}
              </span>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-1">{product.brand}</p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-none mb-4">
                {product.name}
              </h1>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Listed: {new Date(product.releaseDate).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="py-6 border-t border-b border-gray-100 my-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="mt-auto pt-6">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-1">Price</p>
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">${product.price.toLocaleString()}</h2>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-1">Status</p>
                {product.stockQuantity > 0 ? (
                  <span className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full">{product.stockQuantity} in stock</span>
                ) : (
                  <span className="text-red-500 font-bold bg-red-50 px-3 py-1 rounded-full">Out of stock</span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button
                className={`flex-1 py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all ${
                  product.productAvailable && product.stockQuantity > 0
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                onClick={handlAddToCart}
                disabled={!product.productAvailable || product.stockQuantity === 0}
              >
                <i className="bi bi-cart-plus mr-2 text-xl"></i>
                {product.stockQuantity !== 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>

            <div className="flex gap-4 border-t border-gray-100 pt-6">
              <button
                className="flex-1 py-3 text-blue-600 font-semibold bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center"
                onClick={handleEditClick}
              >
                <i className="bi bi-pencil mr-2"></i> Update
              </button>

              <button
                className="flex-1 py-3 text-red-600 font-semibold bg-white border border-red-200 rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center"
                onClick={deleteProduct}
              >
                <i className="bi bi-trash mr-2"></i> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;