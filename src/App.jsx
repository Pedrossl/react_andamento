import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";

const foodProducts = [
  {
    id: 1,
    name: "X-Burguer",
    description: "Pão, carne, queijo e alface",
    price: 18.90,
    emoji: "🍔",
    qty: 0
  },
  {
    id: 2,
    name: "X-Salada",
    description: "Pão, carne, queijo, alface e tomate",
    price: 20.90,
    emoji: "🥪",
    qty: 0
  },
  {
    id: 3,
    name: "Batata Frita",
    description: "Porção de batatas crocantes",
    price: 12.00,
    emoji: "🍟",
    qty: 0
  },
  {
    id: 4,
    name: "Hot Dog",
    description: "Pão, salsicha, molho e batata palha",
    price: 15.50,
    emoji: "🌭",
    qty: 0
  },
  {
    id: 5,
    name: "Pizza Calabresa",
    description: "Fatia de pizza com calabresa e queijo",
    price: 10.00,
    emoji: "🍕",
    qty: 0
  },
  {
    id: 6,
    name: "Nuggets",
    description: "Porção de frango empanado",
    price: 14.00,
    emoji: "🍗",
    qty: 0
  }
];

function App(){
  const [products, setProducts] = useState(foodProducts)

  return(
    <div className="min-h-screen bg-orange-50">
      <Navbar/>
      <div className="max-w-5x1 mx-auto px-4 py-8 flex flex-col ">
          <div className="flex-1 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {products.map((product) =>(
                    <ProductCard product={product}/>
                ))}
              </div>
          </div>
      </div>
    </div>
  )
}
export default App
