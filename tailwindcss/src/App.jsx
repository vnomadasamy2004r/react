
import React, { useState } from "react";
import Button from "@mui/material/Button";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function App() {

  const [cart, setCart] = useState(0);

  const products = [
    {
      id: 1,
      name: "NOTHING PHONE (3a)",
      version: "8GB RAM | 128GB STORAGE",
      price: "₹24,999",
      image: "/phone3a.png",
      bg: "bg-blue-300",
    },
    {
      id: 2,
      name: "NOTHING PHONE (3a) PRO",
      version: "8GB RAM | 256GB STORAGE",
      price: "₹29,999",
      image: "/phone3apro.png",
      bg: "bg-white-400",
     
    }
  ];

  return (

    <div className="h-screen w-full overflow-hidden">

      <nav className="h-[55px] bg-red-500 flex justify-between items-center px-4 md:px-8">

        <h1 className="text-xl font-extrabold">
          NOTHING smart phones
        </h1>

        <div className="flex gap-3 md:gap-8 text-xs md:text-sm font-semibold">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="flex items-center gap-1 text-sm">
          <ShoppingCartIcon fontSize="small" />
          Cart ({cart})
        </div>

      </nav>

      <section
        id="home"
        className="grid grid-cols-2 h-[calc(100dvh-55px)]"
      >

        {products.map((product) => (

          <div
            key={product.id}
            className={`${product.bg} flex flex-col justify-between items-center text-center p-3 md:p-8 min-h-0 overflow-hidden`}
          >

            <div className="flex-1 max-h-full w-full flex justify-center items-center py-2">
               <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full max-w-[290px] object-contain hover:scale-105 transition duration-300"
                />
            </div>

            <div className="w-full shrink-0">

              <h2 className="text-sm md:text-2xl font-extrabold mb-2">
                {product.name}
              </h2>

              <p className="text-[9px] md:text-sm font-medium mb-1">
                {product.version}
              </p>

              <h3 className="text-lg md:text-2xl font-bold mb-3">
                {product.price}
              </h3>

              <Button
                variant="contained"
                fullWidth
                onClick={() => setCart(cart + 1)}
                sx={{
                  backgroundColor: product.button,
                  padding: "8px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  "&:hover": {
                    opacity: 0.85,
                    backgroundColor: product.button
                  }
                }}
              >
                ADD TO CART
              </Button>

            </div>

          </div>

        ))}

      </section>

    </div>
  );
}

export default App;

