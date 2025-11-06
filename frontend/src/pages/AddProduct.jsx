import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AddProduct() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: '',
    image_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Product categories with suggested prices
  const categories = [
    { name: 'Electronics', price: 299.99, icon: '📱' },
    { name: 'Fashion', price: 79.99, icon: '👕' },
    { name: 'Home & Kitchen', price: 149.99, icon: '🏠' },
    { name: 'Sports & Outdoors', price: 89.99, icon: '⚽' },
    { name: 'Books', price: 19.99, icon: '📚' },
    { name: 'Toys & Games', price: 34.99, icon: '🧸' },
    { name: 'Beauty & Personal Care', price: 49.99, icon: '💄' },
    { name: 'Jewelry & Accessories', price: 129.99, icon: '💍' },
    { name: 'Food & Beverages', price: 24.99, icon: '🍔' },
    { name: 'Furniture', price: 399.99, icon: '🪑' }
  ];

  const handleCategorySelect = (categoryName, price) => {
    setFormData(prev => ({
      ...prev,
      category: categoryName
    }));
    setError('');
  };

  const handleImageUrlChange = (e) => {
    setFormData(prev => ({
      ...prev,
      image_url: e.target.value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.category) {
      setError('Please select a category');
      return;
    }

    if (!formData.image_url.trim()) {
      setError('Please provide an image URL');
      return;
    }

    // Validate URL format
    try {
      new URL(formData.image_url);
    } catch {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Get the selected category details
      const selectedCategory = categories.find(c => c.name === formData.category);
      
      await axios.post('/api/products', {
        name: formData.category,
        price: selectedCategory.price,
        image_url: formData.image_url.trim()
      });

      // Success - redirect to home
      navigate('/');
    } catch (err) {
      console.error('Error adding product:', err);
      setError(err.response?.data?.message || 'Failed to add product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            Add New Product
          </h1>
          <p className="text-gray-600">Select category and paste Unsplash image URL</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Step 1: Select Category */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Step 1: Select Product Category *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => handleCategorySelect(cat.name, cat.price)}
                    className={`p-4 rounded-xl border-2 transition-all text-center ${
                      formData.category === cat.name
                        ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{cat.icon}</div>
                    <div className="text-xs font-semibold text-gray-700 leading-tight">
                      {cat.name}
                    </div>
                    <div className="text-xs text-blue-600 font-bold mt-1">
                      ${cat.price}
                    </div>
                  </button>
                ))}
              </div>
              {formData.category && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    ✓ Selected: <strong>{formData.category}</strong> - ${categories.find(c => c.name === formData.category)?.price}
                  </p>
                </div>
              )}
            </div>

            {/* Step 2: Add Image URL */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Step 2: Paste Unsplash Image URL *
              </label>

              {/* URL Input */}
              <input
                type="url"
                value={formData.image_url}
                onChange={handleImageUrlChange}
                placeholder="Paste Unsplash image URL here..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
              
              {/* Unsplash Tips */}
              <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs font-semibold text-blue-900 mb-1">💡 How to Get Unsplash URL:</p>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Visit <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline font-semibold">unsplash.com</a></li>
                  <li>• Search for your product (e.g., "phone", "shoes", "laptop")</li>
                  <li>• Right-click on any image → Select "Copy image address"</li>
                  <li>• Paste the URL in the field above</li>
                </ul>
              </div>
            </div>

            {/* Image Preview */}
            {formData.image_url && (
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  Preview
                </label>
                <div className="relative w-full max-w-md mx-auto h-64 bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200">
                  <img
                    src={formData.image_url}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/CCCCCC/666666?text=Invalid+Image+URL';
                    }}
                  />
                </div>
                <p className="text-center text-sm text-gray-600 mt-2">
                  {formData.category || 'Product'} - ${categories.find(c => c.name === formData.category)?.price || '0.00'}
                </p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 font-medium">{error}</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading || !formData.category || !formData.image_url}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-6 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Adding Product...
                  </span>
                ) : (
                  '✓ Add Product to Store'
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-8 bg-gray-100 text-gray-700 font-semibold py-4 rounded-lg hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


