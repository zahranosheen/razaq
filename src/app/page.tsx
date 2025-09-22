export default function EcommerceHome() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold mb-4">Welcome to ShopEasy</h1>
      <p className="text-lg mb-6">
        Your one-stop shop for everyday products at the best prices.
      </p>

      {/* Products Section */}
      <h2 className="text-2xl font-semibold mb-4">Our Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        <div className="border p-4 rounded-lg shadow">
          <h3 className="font-bold">Product 1</h3>
          <p className="text-gray-600">Short description</p>
          <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">
            Buy Now
          </button>
        </div>
        <div className="border p-4 rounded-lg shadow">
          <h3 className="font-bold">Product 2</h3>
          <p className="text-gray-600">Short description</p>
          <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">
            Buy Now
          </button>
        </div>
        <div className="border p-4 rounded-lg shadow">
          <h3 className="font-bold">Product 3</h3>
          <p className="text-gray-600">Short description</p>
          <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">
            Buy Now
          </button>
        </div>
        <div className="border p-4 rounded-lg shadow">
          <h3 className="font-bold">Product 4</h3>
          <p className="text-gray-600">Short description</p>
          <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
