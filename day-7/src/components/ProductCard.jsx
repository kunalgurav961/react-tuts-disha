
import React from 'react'

const ProductCard = ({ product }) => {
    return (
        <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-lg transition-all">

            <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full capitalize">
                {product.category}
            </span>

            <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain my-5"
            />

            <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">
                {product.title}
            </h2>

            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {product.description}
            </p>

            <div className="flex items-center gap-2 mt-3">
                <span className="text-amber-500 font-medium">
                    ★ {product.rating.rate}
                </span>

                <span className="text-sm text-gray-400">
                    ({product.rating.count} reviews)
                </span>
            </div>

            <h3 className="text-2xl font-bold mt-4">
                ${product.price.toFixed(2)}
            </h3>

            <button className="w-full bg-black text-white py-3 rounded-lg mt-4 hover:bg-gray-800 cursor-pointer transition-colors">
                Add to Cart
            </button>

        </div>
    )
}

export default ProductCard
