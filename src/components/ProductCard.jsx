function ProductCard({product}){
    return(
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 flex flex-col">
            <div className="text-6xl text-center py-2">{product.emoji}</div>
            <div className="flex-1">
                <h3 className="font-bold text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{product.description}</p>
            </div>
            <div className="flex items-center justify-between mt-1">
                <p className="text-red-500 font-bold text-lg">{product.price.toFixed(2)}</p>
                <button className="bg-red-500">Adicionar</button>
            </div>

        </div>
    )
}
export default ProductCard
