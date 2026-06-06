"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ShoppingBag, Check } from "lucide-react";
import { motion } from "framer-motion";

interface Product {
  id: string;
  name: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  tag?: string;
}

export default function ProductShop() {
  const [cartCount, setCartCount] = useState(0);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const products: Product[] = [
    {
      id: "oil",
      name: "Sandalwood Beard Elixir",
      price: "$32",
      rating: 5,
      reviews: 140,
      image: "/product_oil.png",
      description: "Infused with organic argan and jojoba oils to deeply hydrate skin and soften coarse beard hair.",
      tag: "Best Seller",
    },
    {
      id: "wax",
      name: "Luxury Styling Pomade",
      price: "$28",
      rating: 5,
      reviews: 95,
      image: "https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=500&auto=format&fit=crop",
      description: "Strong-hold, medium-shine water-soluble pomade. Perfect for structuring classic pompadours.",
    },
    {
      id: "shampoo",
      name: "Charcoal Scalp Wash",
      price: "$24",
      rating: 4.8,
      reviews: 74,
      image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=500&auto=format&fit=crop",
      description: "Activated charcoal shampoo designed to clarify follicles, eliminate product buildup, and soothe itchiness.",
    },
    {
      id: "spray",
      name: "Sea Salt Texturizing Spray",
      price: "$26",
      rating: 4.9,
      reviews: 62,
      image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=500&auto=format&fit=crop",
      description: "Adds instant volume and organic texture with a natural matte finish. Light hold for casual messy styles.",
    },
    {
      id: "kit",
      name: "The Gentleman's Grooming Kit",
      price: "$95",
      rating: 5,
      reviews: 110,
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=500&auto=format&fit=crop",
      description: "Premium full-grain leather toiletry bag equipped with styling wax, sandalwood beard oil, and a pocket comb.",
      tag: "Limited Edition",
    },
  ];

  const handleAddToCart = (productId: string) => {
    setCartCount((prev) => prev + 1);
    setAddedProductId(productId);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  return (
    <section id="shop" className="py-24 md:py-32 bg-[#060606] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-gold-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex justify-between items-center w-full max-w-5xl mb-4">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary">
              Premium Retail
            </span>
            {/* Cart Counter Badge */}
            <div className="flex items-center gap-2 border border-gold-primary/20 bg-[#090909] px-4 py-1.5 text-xs text-white">
              <ShoppingBag className="h-4 w-4 text-gold-primary" />
              <span>Lounge Cart (<span className="text-gold-primary font-bold">{cartCount}</span>)</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Shop Grooming Products
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            Maintain your bespoke style at home. We stock exclusively certified, organic hair and skin products imported from global houses.
          </p>
        </div>

        {/* E-commerce grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {products.map((product, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={product.id}
              className="glass-card flex flex-col justify-between overflow-hidden border border-white/5 relative group h-[480px]"
            >
              {/* Product Label */}
              {product.tag && (
                <div className="absolute top-4 right-4 z-20 bg-gold-primary text-black font-extrabold text-[8px] uppercase tracking-widest px-2.5 py-0.5">
                  {product.tag}
                </div>
              )}

              {/* Product image */}
              <div className="h-[220px] relative w-full overflow-hidden bg-black flex items-center justify-center border-b border-white/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Details */}
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: Math.floor(product.rating) }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-gold-primary text-gold-primary" />
                    ))}
                    <span className="text-[9px] text-gray-500 font-medium ml-1">({product.reviews})</span>
                  </div>

                  <h3 className="font-serif text-sm font-bold text-white mb-2 group-hover:text-gold-primary transition-colors min-h-[36px]">
                    {product.name}
                  </h3>

                  <p className="text-gray-400 text-[11px] font-light leading-relaxed line-clamp-3 mb-4">
                    {product.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between mb-4 border-t border-white/5 pt-4">
                    <span className="text-[10px] uppercase text-gray-500 tracking-wider">Lounge Price</span>
                    <span className="font-serif text-gold-primary font-black text-lg">{product.price}</span>
                  </div>

                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className="w-full gold-outline-btn py-2.5 rounded-none text-[9px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 group-hover:bg-gold-primary group-hover:text-black"
                  >
                    {addedProductId === product.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-500" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
