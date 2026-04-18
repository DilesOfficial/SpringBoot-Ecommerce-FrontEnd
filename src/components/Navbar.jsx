import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = ({ onSelectCategory }) => {
  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : "light-theme";
  };
  
  const [selectedCategory, setSelectedCategory] = useState("");
  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showNoProductsMessage, setShowNoProductsMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // 2. Add these new state variables
const [isNavCollapsed, setIsNavCollapsed] = useState(true);
const navbarRef = useRef(null);
  
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetchInitialData();
  }, []);

  // 3. Add this to your useEffect or as a separate useEffect
useEffect(() => {
  // Add click event listener to close navbar when clicking outside
  const handleClickOutside = (event) => {
    if (navbarRef.current && !navbarRef.current.contains(event.target)) {
      setIsNavCollapsed(true);
    }
  };
  
  // Add event listener to document when component mounts
  document.addEventListener("mousedown", handleClickOutside);
  
  // Clean up event listener on component unmount
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  // Initial data fetch (if needed)
  const fetchInitialData = async () => {
    try {
      const response = await axios.get(`${baseUrl}/api/products`);
      console.log(response.data, 'navbar initial data');
    } catch (error) {
      console.error("Error fetching initial data:", error);
    }
  };

// 4. Add these new functions
// Toggle navbar collapse state
const handleNavbarToggle = () => {
  setIsNavCollapsed(!isNavCollapsed);
};

// Close navbar when a link is clicked
const handleLinkClick = () => {
  setIsNavCollapsed(true);
};

  // Handle input change and perform live search
  const handleChange = async (e) => {
    const value = e.target.value;
    setInput(value);
    
    if (value.trim() === "") {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }
    
    setShowSearchResults(true);
    setIsLoading(true);
    
    try {
      const response = await axios.get(
        `${baseUrl}/api/products/search?keyword=${value}`
      );
      setSearchResults(response.data);
      if (response.data.length === 0) {
        setNoResults(true);
      } else {
        setNoResults(false);
      }
    } catch (error) {
      console.error("Error fetching live search results:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Keep handleSubmit for the "View All Results" or pressing Enter
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (input.trim() === "") return;
    
    setShowNoProductsMessage(false);
    setIsNavCollapsed(true);
    setShowSearchResults(false);
    
    try {
      const response = await axios.get(
        `${baseUrl}/api/products/search?keyword=${input}`
      );
      
      if (response.data.length === 0) {
        setNoResults(true);
        setShowNoProductsMessage(true);
      } else {
        navigate(`/search-results`, { state: { searchData: response.data } });
      }
    } catch (error) {
      console.error("Error searching:", error);
      setShowNoProductsMessage(true);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    onSelectCategory(category);
    setIsNavCollapsed(true);
  };
  
  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const categories = [
    "Laptop",
    "Headphone",
    "Mobile",
    "Electronics",
    "Toys",
    "Fashion",
  ];
  
  return (
    <nav className="fixed w-full z-50 top-0 bg-white/80 border-b border-gray-200 backdrop-blur-md shadow-sm transition-all duration-300" ref={navbarRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight no-underline">
              Diles
            </a>
          </div>

          {/* Hamburger Menu (Mobile) */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={handleNavbarToggle}
              className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
            >
              <i className="bi bi-list text-2xl"></i>
            </button>
          </div>

          {/* Desktop Links - Center */}
          <div className="hidden lg:flex lg:items-center lg:justify-center flex-1">
            <div className="flex space-x-8">
              <a href="/" className="text-gray-800 hover:text-blue-600 font-medium transition-colors no-underline" onClick={handleLinkClick}>Home</a>
              <a href="/add_product" className="text-gray-600 hover:text-blue-600 font-medium transition-colors no-underline" onClick={handleLinkClick}>Add Product</a>
              <a href="/orders" className="text-gray-600 hover:text-blue-600 font-medium transition-colors no-underline" onClick={handleLinkClick}>Orders</a>
            </div>
          </div>
            
          {/* Right Actions (Cart & Search) */}
          <div className="hidden lg:flex lg:items-center lg:justify-end lg:flex-1 space-x-6">
            <a href="/cart" className="flex items-center text-gray-700 hover:text-blue-600 font-semibold group transition-all no-underline" onClick={handleLinkClick}>
              <div className="relative p-2 rounded-full bg-blue-50 group-hover:bg-blue-100 transition-colors mr-2">
                <i className="bi bi-cart text-lg text-blue-600"></i>
              </div>
              <span className="hidden xl:inline">Cart</span>
            </a>

            {/* Live Search Bar */}
            <div className="relative flex w-72 h-10" ref={navbarRef}>
              <form onSubmit={handleSubmit} id="searchForm" className="w-full">
                <input
                  type="search"
                  placeholder="Search gear..."
                  className="w-full h-full pl-4 pr-10 border border-gray-200 bg-gray-50 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all shadow-sm"
                  value={input}
                  onChange={handleChange}
                  onFocus={() => setShowSearchResults(true)}
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="absolute right-1 top-1 bottom-1 px-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  {isLoading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  ) : (
                    <i className="bi bi-search text-sm"></i>
                  )}
                </button>
              </form>

              {/* Live Search Dropdown Popup */}
              {showSearchResults && input.trim() !== "" && (
                <div className="absolute top-12 right-0 w-80 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden z-[100] max-h-96 overflow-y-auto">
                  {isLoading && searchResults.length === 0 ? (
                    <div className="p-4 text-center text-gray-500">
                      <div className="animate-spin inline-block w-4 h-4 border-2 border-current border-t-transparent text-blue-600 rounded-full" role="status" aria-label="loading"></div>
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="py-2">
                      <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-widest bg-gray-50">Results</div>
                      {searchResults.map((p) => (
                        <div 
                          key={p.id} 
                          className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-50 last:border-0 transition-colors"
                          onClick={() => {
                            navigate(`/product/${p.id}`);
                            setShowSearchResults(false);
                            setInput("");
                          }}
                        >
                          <div className="h-10 w-10 bg-white border border-gray-100 rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                            <img src={p.imageData ? `data:image/jpeg;base64,${p.imageData}` : ""} alt={p.name} className="h-8 w-8 object-contain mix-blend-multiply" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-900 line-clamp-1">{p.name}</div>
                            <div className="text-xs text-blue-600 font-semibold">${p.price}</div>
                          </div>
                        </div>
                      ))}
                      <div 
                        className="px-4 py-3 text-center text-xs font-bold text-blue-600 uppercase tracking-widest hover:bg-blue-50 cursor-pointer border-t border-gray-100 transition-colors"
                        onClick={handleSubmit}
                      >
                        View All Results
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                      No products found.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <div className={`lg:hidden absolute top-16 left-0 w-full bg-white shadow-lg flex-col p-4 space-y-4 border-t border-gray-100 transition-all ${isNavCollapsed ? 'hidden' : 'flex'}`}>
            <a href="/" className="text-gray-800 hover:text-blue-600 font-medium no-underline" onClick={handleLinkClick}>Home</a>
            <a href="/add_product" className="text-gray-600 hover:text-blue-600 font-medium no-underline" onClick={handleLinkClick}>Add Product</a>
            <a href="/orders" className="text-gray-600 hover:text-blue-600 font-medium no-underline" onClick={handleLinkClick}>Orders</a>
            <div className="border-t border-gray-100 pt-4 flex flex-col space-y-4">
              <a href="/cart" className="flex items-center text-gray-700 font-semibold no-underline" onClick={handleLinkClick}>
                <i className="bi bi-cart text-lg text-blue-600 mr-2"></i> Cart
              </a>
              <form onSubmit={handleSubmit} className="relative flex w-full">
                <input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={input}
                  onChange={handleChange}
                  onFocus={() => setShowSearchResults(true)}
                  autoComplete="off"
                />
                <button type="submit" className="absolute right-1 top-1 bottom-1 px-3 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  <i className="bi bi-search text-sm"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Mobile Search Error Message */}
        {showNoProductsMessage && (
          <div className="absolute top-full right-4 mt-2 bg-yellow-50 text-yellow-800 px-4 py-2 border border-yellow-200 rounded-lg shadow-lg z-50 animate-bounce">
            No products found matching your search.
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;