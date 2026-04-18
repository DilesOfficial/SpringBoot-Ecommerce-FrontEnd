import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import unplugged from "../assets/unplugged.png";
import AppContext from "../Context/Context";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(AppContext);

  useEffect(() => {
    if (location.state && location.state.searchData) {
      setSearchData(location.state.searchData);
      setLoading(false);
    } else {
      navigate("/");
    }
  }, [location, navigate]);

  const convertBase64ToDataURL = (base64String, mimeType = 'image/jpeg') => {
    if (!base64String) return unplugged;
    if (base64String.startsWith('data:')) return base64String;
    if (base64String.startsWith('http')) return base64String;
    return `data:${mimeType};base64,${base64String}`;
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Search Results</h2>
        <span className="text-gray-500 font-medium bg-gray-100 px-4 py-1 rounded-full">{searchData.length} Found</span>
      </div>

      {searchData.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-2xl flex items-center shadow-sm">
          <i className="bi bi-info-circle-fill text-xl mr-3"></i>
          <span className="font-medium text-lg">No products found matching your search. Try different keywords!</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
          {searchData.map((product) => {
            const { id, brand, name, price, productAvailable, imageData, stockQuantity } = product;

            return (
              <div key={id} className={`group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 transform hover:-translate-y-2 flex flex-col ${!productAvailable ? 'opacity-60 grayscale' : ''}`}>
                <Link to={`/product/${id}`} className="flex-grow flex flex-col cursor-pointer no-underline">
                  <div className="h-48 overflow-hidden bg-gray-50 flex items-center justify-center p-6 relative">
                    {!productAvailable && (
                      <div className="absolute inset-0 bg-white/40 z-10 flex items-center justify-center">
                        <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full tracking-widest">UNAVAILABLE</span>
                      </div>
                    )}
                    <img
                      src={convertBase64ToDataURL(imageData)}
                      alt={name}
                      className="object-contain h-full w-full group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => { e.target.src = unplugged; }}
                    />
                  </div>
                  
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="text-xs text-blue-600 font-semibold mb-1 uppercase tracking-wider">{brand}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{name}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{product.description}</p>
                    
                    <div className="mt-auto pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xl font-extrabold text-gray-900">${price.toLocaleString()}</span>
                      </div>
                      
                      <button
                        className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center transition-all ${
                          productAvailable && stockQuantity > 0 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                        onClick={(e) => {
                          if(productAvailable && stockQuantity > 0) handleAddToCart(e, product);
                        }}
                        disabled={!productAvailable || stockQuantity <= 0}
                      >
                        {productAvailable && stockQuantity > 0 ? (
                          <>
                            <i className="bi bi-cart-plus mr-2 text-lg"></i>
                            Add to Cart
                          </>
                        ) : "Out of Stock"}
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SearchResults;