import React, { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { DEMO_PRODUCTS, SHOPPING_BENEFITS } from '../../data/shopifyContent';

export default function ShopifyShoppingDemo() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const product = DEMO_PRODUCTS[selectedIdx];

  const handleAddToCart = () => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    setCartOpen(true);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotalAed = cartItems.reduce((sum, item) => sum + item.priceAed * item.qty, 0);

  return (
    <section
      id="shopify-what-is"
      data-sh-reveal
      className="relative py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E5E0]"
    >
      <span id="shopify-why-matters" className="absolute" aria-hidden="true" />
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Interactive PDP + Cart Drawer Demonstration */}
          <div className="lg:col-span-6 relative">
            <div className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-2xl p-4 sm:p-6 relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E8E5E0] text-[11px]">
                <span className="font-bold uppercase tracking-wider text-[#008060]">
                  Interactive Storefront Demo
                </span>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-1.5 font-bold text-[#171717] hover:text-[#E26D22] cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cart ({totalCount})</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Product Image + Thumbnails */}
                <div className="sm:col-span-6 space-y-2.5">
                  <div data-sh-mask className="overflow-hidden rounded-xl border border-[#E8E5E0] bg-[#FFFFFF]">
                    <img
                      src={product.image}
                      alt={product.alt}
                      width={800}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[4/4.3] object-cover block transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {DEMO_PRODUCTS.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        aria-label={`Preview ${p.title}`}
                        className={`rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          selectedIdx === idx ? 'border-[#E26D22]' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={p.image}
                          alt={p.variant}
                          width={160}
                          height={120}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-12 object-cover block"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Controls */}
                <div className="sm:col-span-6 space-y-4">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#E26D22]">
                      {product.sku} · Demo Product
                    </span>
                    <h3 className="text-[19px] font-extrabold text-[#171717] mt-1">
                      {product.title}
                    </h3>
                    <div className="text-[16px] font-bold text-[#171717] mt-1">
                      AED {product.priceAed}
                    </div>
                    <p className="text-[12px] text-[#626262] mt-1">{product.note}</p>
                  </div>

                  {/* Variant Picker */}
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#626262] mb-2">
                      Material / Edition: <span className="text-[#171717]">{product.variant}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {DEMO_PRODUCTS.map((p, idx) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedIdx(idx)}
                          className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition-colors cursor-pointer ${
                            selectedIdx === idx
                              ? 'bg-[#171717] text-white border-[#171717]'
                              : 'bg-[#FFFFFF] text-[#171717] border-[#E8E5E0] hover:border-[#171717]'
                          }`}
                        >
                          {p.variant}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity + Add to Cart */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="inline-flex items-center border border-[#E8E5E0] bg-[#FFFFFF] rounded-full">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="w-9 h-9 flex items-center justify-center text-[#171717] hover:text-[#E26D22] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center text-[13px] font-bold">{qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty((q) => Math.min(10, q + 1))}
                        className="w-9 h-9 flex items-center justify-center text-[#171717] hover:text-[#E26D22] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="flex-1 min-h-[40px] px-4 py-2 rounded-full bg-[#E26D22] hover:bg-[#C95C16] text-white text-[12.5px] font-bold transition-colors cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              {/* Slide-Over Demonstration Cart Drawer */}
              {cartOpen && (
                <div
                  role="dialog"
                  aria-label="Demonstration shopping cart"
                  className="absolute inset-y-0 right-0 w-full sm:w-[310px] bg-[#FFFFFF] border-l border-[#E8E5E0] shadow-2xl p-5 flex flex-col justify-between z-20"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E8E5E0]">
                      <span className="text-[13px] font-extrabold text-[#171717]">
                        Demo Cart ({totalCount})
                      </span>
                      <button
                        type="button"
                        aria-label="Close demonstration cart"
                        onClick={() => setCartOpen(false)}
                        className="w-7 h-7 rounded-full border border-[#E8E5E0] flex items-center justify-center text-[#171717] hover:border-[#171717] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    {cartItems.length === 0 ? (
                      <p className="text-[12.5px] text-[#626262]">Your demonstration cart is empty.</p>
                    ) : (
                      <div className="space-y-3 max-h-[210px] overflow-y-auto pr-1">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex items-center gap-3 text-[12px]">
                            <img
                              src={item.image}
                              alt={item.title}
                              width={48}
                              height={48}
                              className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[#E8E5E0]"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="font-bold text-[#171717] truncate">{item.title}</div>
                              <div className="text-[#626262]">
                                {item.qty} × AED {item.priceAed}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#E8E5E0] space-y-2">
                    <div className="flex items-center justify-between text-[13px] font-bold text-[#171717]">
                      <span>Subtotal</span>
                      <span>AED {subtotalAed}</span>
                    </div>
                    <p className="text-[10.5px] text-[#626262]">
                      Demonstration interface only — no real payment is processed.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Editorial Explanation + Answer-First GEO Definition */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-[#E26D22] mb-3">
                INTERACTIVE SHOPPING EXPERIENCE
              </p>
              <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold text-[#171717] leading-[1.08] tracking-[-0.025em] mb-4">
                From First Click.
                <span className="block">To Final Checkout.</span>
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#363636] font-medium mb-3">
                We design Shopify experiences that make products easier to discover, evaluate, and purchase.
              </p>
              <p className="text-[14.5px] leading-[1.7] text-[#626262]">
                Shopify development involves designing, customizing, and configuring online stores using Shopify&apos;s commerce platform—including themes, product catalogs, payment integrations, shipping, and search optimization.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {SHOPPING_BENEFITS.map((b) => (
                <div
                  key={b.title}
                  className="bg-[#FAF9F6] border border-[#E8E5E0] rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <Check className="w-4 h-4 text-[#E26D22] shrink-0" aria-hidden="true" />
                    <h3 className="text-[14.5px] font-bold text-[#171717]">{b.title}</h3>
                  </div>
                  <p className="text-[13px] leading-[1.55] text-[#626262]">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
