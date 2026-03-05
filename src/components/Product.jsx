function Product({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4">

      <div className="w-full h-48 overflow-hidden rounded-lg">
      <img
      src={product.image}
      alt={product.name}
      className="w-full h-full object-cover"
      />
      </div>

      <h2 className="text-xl font-semibold mt-4">
        {product.name}
      </h2>

      <p className="text-gray-600">
        {product.brand}
      </p>

      <p className="text-sm text-gray-500 mt-2">
        {product.description}
      </p>

      <h3 className="text-lg font-bold text-green-600 mt-3">
        ₹ {product.price}
      </h3>

    </div>
  );
}

export default Product;