import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppContext from "../Context/Context";
import unplugged from "../assets/unplugged.png";

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [isDataFetched, setIsDataFetched] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastProduct, setToastProduct] = useState(null);

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  useEffect(() => {
    console.log(data, 'data from home page');
  }, [data]);

  useEffect(() => {
    let toastTimer;
    if (showToast) {
      toastTimer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
    }
    return () => clearTimeout(toastTimer);
  }, [showToast]);

  // Function to convert base64 string to data URL
  const convertBase64ToDataURL = (base64String, mimeType = 'image/jpeg') => {
    if (!base64String) return unplugged; // Return fallback image if no data
    
    // If it's already a data URL, return as is
    if (base64String.startsWith('data:')) {
      return base64String;
    }
    
    // If it's already a URL, return as is
    if (base64String.startsWith('http')) {
      return base64String;
    }
    
    // Convert base64 string to data URL
    return `data:${mimeType};base64,${base64String}`;
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product);
    setToastProduct(product);
    setShowToast(true);
  };

  const filteredProducts = selectedCategory
    ? data.filter((product) => product.category === selectedCategory)
    : data;

  if (isError) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <div className="text-center">
          <img src={unplugged} alt="Error" className="img-fluid" width="100" />
          <h4 className="mt-3">Something went wrong</h4>
        </div>
      </div>
    );
  }
  
  return (
    <>
      {/* Toast Notification */}
      <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 1050 }}>
        <div 
          className={`toast ${showToast ? 'show' : 'hide'}`}
          role="alert" 
          aria-live="assertive" 
          aria-atomic="true"
        >
          <div className="toast-header bg-success text-white">
            <strong className="me-auto">Added to Cart</strong>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={() => setShowToast(false)}
              aria-label="Close"
            ></button>
          </div>
          <div className="toast-body">
            {toastProduct && (
              <div className="d-flex align-items-center">
                <img 
                  src={convertBase64ToDataURL(toastProduct.imageData)} 
                  alt={toastProduct.name} 
                  className="me-2 rounded" 
                  width="40" 
                  height="40"
                  onError={(e) => {
                    e.target.src = unplugged; // Fallback image
                  }}
                />
                <div>
                  <div className="fw-bold">{toastProduct.name}</div>
                  <small>Successfully added to your cart!</small>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative bg-white pt-24 pb-12 lg:pt-36 lg:pb-28 overflow-hidden flex items-center justify-center min-h-[60vh]">
        
        {/* Floating Abstract Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Top Left React-like Atom */}
          <div className="absolute top-[20%] left-[15%] w-16 h-16 opacity-20 text-blue-500 animate-[spin_10s_linear_infinite]">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(30 50 50)" stroke="currentColor" strokeWidth="4"/>
              <ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(-30 50 50)" stroke="currentColor" strokeWidth="4"/>
              <ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(90 50 50)" stroke="currentColor" strokeWidth="4"/>
              <circle cx="50" cy="50" r="8" fill="currentColor"/>
            </svg>
          </div>

          {/* Top Right Hexagon */}
          <div className="absolute top-[30%] right-[20%] w-12 h-12 opacity-20 text-indigo-400 animate-[bounce_4s_infinite]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            </svg>
          </div>

          {/* Bottom Left Square Stack */}
          <div className="absolute bottom-[20%] left-[25%] w-10 h-10 opacity-20 text-purple-400 animate-[pulse_3s_infinite]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <path d="M3 9h18M9 21V9"></path>
            </svg>
          </div>

          {/* Bottom Right Circle */}
          <div className="absolute bottom-[30%] right-[15%] w-14 h-14 opacity-20 text-green-400 animate-[ping_4s_infinite]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
            </svg>
          </div>
          
           {/* Center Background Light Gradient Bulb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full blur-[100px] opacity-60 z-0"></div>
        </div>

        {/* Text Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <h2 className="text-sm md:text-base font-semibold text-blue-600 tracking-widest uppercase mb-4 px-4 py-1 bg-blue-50 rounded-full inline-block">Find Your Dream Tech Gear</h2>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4 transition-all">
            The best gear for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">Top Developers.</span>
          </h1>
          
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 mb-8">
            Discover the perfect gear or accessories. Connect with fast-growing brands and established tech giants.
          </p>
          
          <div className="flex space-x-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all">
              Explore Store
            </button>
            <button className="px-8 py-3 bg-white text-gray-800 border border-gray-200 font-semibold rounded-full shadow-sm hover:shadow-md hover:border-gray-300 transform hover:-translate-y-1 transition-all">
              View Categories
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 relative z-20">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {!filteredProducts || filteredProducts.length === 0 ? (
            <div className="col-span-full py-12 text-center">
              <h4 className="text-2xl text-gray-500 font-medium">No Products Available</h4>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const { id, brand, name, price, productAvailable, imageData, stockQuantity } = product;
              
              return (
                <div key={id} className={`group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 transform hover:-translate-y-2 flex flex-col ${!productAvailable ? 'opacity-60 grayscale' : ''}`}>
                  <Link to={`/product/${id}`} className="flex-grow flex flex-col cursor-pointer no-underline">
                    <div className="h-48 overflow-hidden bg-gray-50 flex items-center justify-center p-6 relative">
                      {/* Unavailable Overlay */}
                      {!productAvailable && (
                        <div className="absolute inset-0 bg-white/40 z-10 flex items-center justify-center">
                          <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full">UNAVAILABLE</span>
                        </div>
                      )}
                      {stockQuantity === 0 && productAvailable && (
                        <div className="absolute inset-0 bg-white/40 z-10 flex items-center justify-center">
                          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">OUT OF STOCK</span>
                        </div>
                      )}
                      <img
                        src={convertBase64ToDataURL(imageData)} 
                        alt={name}
                        className="object-contain h-full w-full group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = unplugged; 
                        }}
                      />
                    </div>
                    
                    <div className="p-5 flex flex-col flex-grow">
                      <div className="text-xs text-blue-600 font-semibold mb-1 uppercase tracking-wider">{brand}</div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{name}</h3>
                      <div className="mt-auto pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xl font-extrabold text-gray-900">${price.toLocaleString()}</span>
                          {stockQuantity > 0 && stockQuantity < 10 && (
                            <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-md">Only {stockQuantity} left</span>
                          )}
                        </div>
                        <button
                          className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center transition-all ${
                            productAvailable && stockQuantity > 0 
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
                              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            if(productAvailable && stockQuantity > 0) handleAddToCart(e, product);
                          }}
                          disabled={!productAvailable || stockQuantity === 0}
                        >
                          {stockQuantity !== 0 ? (
                            <>
                              <i className="bi bi-cart-plus mr-2 text-lg"></i>
                              Add to Cart
                            </>
                          ) : (
                            "Sold Out"
                          )}
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
};

export default Home;