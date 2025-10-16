"use client"

import { useState } from "react"
import { Search, Grid, List, Star, Heart, ShoppingCart } from "lucide-react"

export default function ProductListing() {
  const [viewMode, setViewMode] = useState("grid")
  const [sortBy, setSortBy] = useState("featured")
  const [filters, setFilters] = useState({
    category: "",
    priceRange: "",
    rating: "",
    brand: "",
  })
  const [searchTerm, setSearchTerm] = useState("")

  const products = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 99.99,
      originalPrice: 129.99,
      rating: 4.5,
      reviews: 128,
      image: "/placeholder.svg?height=300&width=300",
      category: "Electronics",
      brand: "TechBrand",
      inStock: true,
      isNew: false,
      isSale: true,
      description: "Premium wireless headphones with noise cancellation",
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      price: 199.99,
      originalPrice: null,
      rating: 4.8,
      reviews: 89,
      image: "/placeholder.svg?height=300&width=300",
      category: "Electronics",
      brand: "FitTech",
      inStock: true,
      isNew: true,
      isSale: false,
      description: "Advanced fitness tracking with heart rate monitor",
    },
    {
      id: 3,
      name: "Organic Cotton T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.2,
      reviews: 45,
      image: "/placeholder.svg?height=300&width=300",
      category: "Clothing",
      brand: "EcoWear",
      inStock: true,
      isNew: false,
      isSale: true,
      description: "Comfortable organic cotton t-shirt in various colors",
    },
    {
      id: 4,
      name: "Professional Camera Lens",
      price: 599.99,
      originalPrice: null,
      rating: 4.9,
      reviews: 67,
      image: "/placeholder.svg?height=300&width=300",
      category: "Photography",
      brand: "LensMaster",
      inStock: false,
      isNew: false,
      isSale: false,
      description: "High-quality lens for professional photography",
    },
    {
      id: 5,
      name: "Ergonomic Office Chair",
      price: 299.99,
      originalPrice: 399.99,
      rating: 4.6,
      reviews: 156,
      image: "/placeholder.svg?height=300&width=300",
      category: "Furniture",
      brand: "ComfortPlus",
      inStock: true,
      isNew: false,
      isSale: true,
      description: "Ergonomic design for all-day comfort",
    },
    {
      id: 6,
      name: "Stainless Steel Water Bottle",
      price: 24.99,
      originalPrice: null,
      rating: 4.4,
      reviews: 203,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lifestyle",
      brand: "HydroLife",
      inStock: true,
      isNew: true,
      isSale: false,
      description: "Insulated water bottle keeps drinks cold for 24 hours",
    },
  ]

  const categories = ["All", "Electronics", "Clothing", "Photography", "Furniture", "Lifestyle"]
  const brands = ["All", "TechBrand", "FitTech", "EcoWear", "LensMaster", "ComfortPlus", "HydroLife"]
  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "newest", label: "Newest" },
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300 dark:text-gray-600"
        }`}
      />
    ))
  }

  const ProductCard = ({ product }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">New</span>}
          {product.isSale && <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">Sale</span>}
        </div>
        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <button className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Heart className="h-4 w-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{product.brand}</span>
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{product.description}</p>

        <div className="flex items-center mb-3">
          <div className="flex items-center">{renderStars(product.rating)}</div>
          <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 dark:text-gray-400 line-through">${product.originalPrice}</span>
            )}
          </div>
          <button
            disabled={!product.inStock}
            className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  )

  const ProductListItem = ({ product }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        <div className="relative flex-shrink-0">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-24 h-24 object-cover rounded-lg"
          />
          <div className="absolute top-1 left-1 flex flex-col gap-1">
            {product.isNew && <span className="bg-green-500 text-white text-xs px-1 py-0.5 rounded">New</span>}
            {product.isSale && <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded">Sale</span>}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="mb-1">
                <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{product.brand}</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{product.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{product.description}</p>

              <div className="flex items-center mb-2">
                <div className="flex items-center">{renderStars(product.rating)}</div>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900 dark:text-white">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {!product.inStock && (
                  <span className="text-sm text-red-600 dark:text-red-400 font-medium">Out of Stock</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 ml-4">
              <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <Heart className="h-5 w-5" />
              </button>
              <button
                disabled={!product.inStock}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Products</h1>
        <p className="text-gray-600 dark:text-gray-400">Discover our amazing collection of products</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Categories</option>
              {categories.slice(1).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={filters.brand}
              onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Brands</option>
              {brands.slice(1).map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select
              value={filters.priceRange}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Prices</option>
              <option value="0-50">$0 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-300">$100 - $300</option>
              <option value="300+">$300+</option>
            </select>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600 dark:text-gray-400">Showing {products.length} products</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white text-sm"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode */}
          <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              } transition-colors`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 ${
                viewMode === "list"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              } transition-colors`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <ProductListItem key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-12 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <button className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed dark:text-white">
            Previous
          </button>
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`px-3 py-2 text-sm rounded ${
                page === 1
                  ? "bg-blue-600 text-white"
                  : "border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white"
              }`}
            >
              {page}
            </button>
          ))}
          <button className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
