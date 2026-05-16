"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, ShoppingBag, Plus, Minus, Trash2, ChevronRight, ChevronLeft,
  MapPin, User, Phone, CheckCircle2, Tag, Loader2, AlertCircle, CheckCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    cart, isCartOpen, setIsCartOpen, removeItem, updateQuantity,
    total,
    appliedCoupon, discountAmount, finalTotal,
    applyCoupon, removeCoupon, clearCart
  } = useCart();

  const [step, setStep] = useState<"cart" | "shipping">("cart");
  const [couponInput, setCouponInput] = useState("");
  const [couponState, setCouponState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [couponMessage, setCouponMessage] = useState("");


  const [formData, setFormData] = useState({
    name: "", whatsapp: "", cep: "", address: "",
    number: "", complement: "", district: "", city: "",
  });

  // STORED DIMENSIONS FOR FUTURE API INTEGRATION:
  // Gloss / Mini Gloss: 2.00 x 12.00 x 16.00 cm
  // Weight: 0.02 kg (20g)
  const [shippingOptions, setShippingOptions] = useState<{id: string, name: string, price: number, days: number}[]>([]);
  const [selectedShipping, setSelectedShipping] = useState<{id: string, name: string, price: number, days: number} | null>(null);
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);


  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Busca CEP automático
    if (name === "cep" && value.length === 8) {
      try {
        setIsCalculatingShipping(true);
        const res = await fetch(`https://viacep.com.br/ws/${value}/json/`);
        const data = await res.json();
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            address: data.logradouro,
            district: data.bairro,
            city: `${data.localidade} - ${data.uf}`,
          }));
          
          // Simulando o cálculo do frete da futura API do Melhor Envio
          setTimeout(() => {
            setShippingOptions([
              { id: "pac", name: "PAC", price: 25.90, days: 7 },
              { id: "sedex", name: "SEDEX", price: 45.50, days: 2 },
            ]);
            setIsCalculatingShipping(false);
          }, 800);
        } else {
            setIsCalculatingShipping(false);
        }
      } catch (err) {
        console.error("Erro ao buscar CEP:", err);
        setIsCalculatingShipping(false);
      }
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponState("loading");
    const result = await applyCoupon(couponInput);
    setCouponMessage(result.message);
    setCouponState(result.success ? "success" : "error");
    if (result.success) setCouponInput("");
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponInput("");
    setCouponState("idle");
    setCouponMessage("");
  };

  const handleCheckout = async () => {
    // setIsSaving(true); // Usando isSaving do estado se necessário (opcional)
    
    try {
      // 1. Salvar no Supabase primeiro
      const orderBody = {
        name: formData.name,
        whatsapp: formData.whatsapp,
        address: { 
           cep: formData.cep,
           address: formData.address,
           number: formData.number,
           district: formData.district,
           city: formData.city,
           complement: formData.complement 
        },
        cart_items: cart.map(i => ({ product: i.product, quantity: i.quantity })),
        total: finalTotal + (selectedShipping?.price || 0),
        shipping: selectedShipping
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderBody),
      });

      const data = await res.json();

      if (!res.ok || !data.orderId) {
        console.error("Erro na API de pedidos:", data);
        alert(`Erro ao criar pedido no banco de dados: ${data.error || 'Verifique se a tabela "orders" existe no Supabase'}`);
        return;
      }

      const orderId = data.orderId;

      // 2. Montar mensagem com o ID gerado
      const discountLine = appliedCoupon
        ? `\n🏷️ *CUPOM:* ${appliedCoupon.code} (-${appliedCoupon.discount}%)\n💸 *DESCONTO:* - R$ ${discountAmount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
        : "";

      const message =
        `👑 *PEDIDO GAROYAL BEAUTY* 👑\n` +
        `🆔 *CÓDIGO:* ${orderId}\n` +
        `👤 *CLIENTE:* ${formData.name}\n` +
        `📱 *CONTATO:* ${formData.whatsapp}\n\n` +
        `🛍️ *ITENS:* \n` +
        cart.map((item) => `▪️ ${item.quantity}x ${item.product.name} (${item.product.price})`).join("\n") +
        `\n\n💰 *SUBTOTAL:* R$ ${total.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` +
        discountLine +
        (selectedShipping ? `\n🚚 *FRETE ESTIMADO (${selectedShipping.name}):* R$ ${selectedShipping.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` : "") +
        `\n✅ *TOTAL ESTIMADO:* R$ ${(finalTotal + (selectedShipping?.price || 0)).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}\n` +
        `\n⚠️ *Atenção:* O valor final do frete será confirmado durante o atendimento.\n` +
        `\n📍 *ENDEREÇO DE ENTREGA:* \n` +
        `${formData.address}, ${formData.number}\n` +
        `${formData.complement ? formData.complement + " - " : ""}${formData.district}\n` +
        `${formData.city}\n\n` +
        `✨ *Aguardando instruções de pagamento para confirmar pedido:* ${orderId}`;

      const whatsappNumber = "5551993156969"; // Número real do cliente
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      
      // Limpar carrinho e resetar estado após abrir o WhatsApp
      clearCart();
      setStep("cart");
      setIsCartOpen(false);
      
      window.open(url, "_blank");
    } catch (error) {
      console.error("Erro ao gerar pedido:", error);
      alert("Houve um erro ao processar seu pedido. Tente novamente.");
    }
  };

  const isFormValid = formData.name && formData.whatsapp && formData.address && formData.number && formData.city && (shippingOptions.length === 0 || selectedShipping !== null);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-[-20px_0_50px_rgba(0,0,0,0.1)] z-[101] flex flex-col pt-24 pb-12 ring-1 ring-gray-100 uppercase"
          >
            {/* HEADER */}
            <div className="px-8 flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <ShoppingBag className="w-5 h-5 text-pink-500" />
                <h2 className="text-lg font-light tracking-[0.3em]">{step === "cart" ? "Carrinho" : "Entrega"}</h2>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-3 bg-gray-50 rounded-full hover:bg-gray-100 transition-all">
                <X size={18} />
              </button>
            </div>

            {/* PROGRESS */}
            <div className="px-8 mb-10 flex gap-2">
              <div className={`h-1 flex-grow rounded-full transition-all duration-500 ${step === "cart" || step === "shipping" ? "bg-black" : "bg-gray-100"}`} />
              <div className={`h-1 flex-grow rounded-full transition-all duration-500 ${step === "shipping" ? "bg-black" : "bg-gray-100"}`} />
            </div>

            {/* CONTENT */}
            <div className="flex-grow overflow-y-auto px-8 scrollbar-hide">
              <AnimatePresence mode="wait">
                {step === "cart" ? (
                  <motion.div key="cart-step" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                    {cart.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-6 pt-20">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                          <ShoppingBag className="w-8 h-8 text-gray-200" />
                        </div>
                        <p className="text-[10px] tracking-[0.2em] text-gray-400 font-bold">Vazio por enquanto</p>
                      </div>
                    ) : (
                      <>
                        {cart.map((item) => (
                          <div key={item.id} className="flex gap-6 group relative">
                            <div className="w-20 h-28 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                              <img src={item.product.src} className="w-full h-full object-cover" alt={item.product.name} />
                            </div>
                            <div className="flex-grow flex flex-col justify-between py-1 items-start text-left">
                              <div className="space-y-1">
                                <h4 className="text-[10px] font-bold tracking-widest text-gray-900 leading-tight">{item.product.name}</h4>
                                <p className="text-[10px] font-bold text-pink-500">{item.product.price}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="flex items-center bg-gray-50 rounded-full p-1 border border-gray-100">
                                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-white rounded-full transition-all"><Minus size={10} /></button>
                                  <span className="w-6 text-center text-[10px] font-bold font-mono">{item.quantity}</span>
                                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-white rounded-full transition-all"><Plus size={10} /></button>
                                </div>
                                <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 transition-all"><Trash2 size={14} /></button>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* ── COUPON SECTION ── */}
                        <div className="pt-6 border-t border-gray-50">
                          <label className="text-[8px] font-bold tracking-widest text-gray-400 flex items-center gap-2 mb-3">
                            <Tag size={10} /> CUPOM DE DESCONTO
                          </label>

                          {appliedCoupon ? (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center justify-between bg-green-50 border border-green-200 rounded-2xl px-5 py-4"
                            >
                              <div className="flex items-center gap-3">
                                <CheckCircle size={16} className="text-green-500" />
                                <div>
                                  <p className="text-[10px] font-bold tracking-widest text-green-700">{appliedCoupon.code}</p>
                                  <p className="text-[9px] text-green-600">{appliedCoupon.discount}% de desconto aplicado</p>
                                </div>
                              </div>
                              <button onClick={handleRemoveCoupon} className="p-1.5 text-green-400 hover:text-red-500 transition-colors">
                                <X size={14} />
                              </button>
                            </motion.div>
                          ) : (
                            <div className="space-y-2">
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={couponInput}
                                  onChange={(e) => {
                                    setCouponInput(e.target.value.toUpperCase());
                                    setCouponState("idle");
                                  }}
                                  onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                                  placeholder="CÓDIGO DO CUPOM"
                                  className="flex-grow bg-pink-50/40 border border-pink-100 focus:border-pink-400 rounded-2xl py-3.5 px-5 text-xs tracking-widest outline-none transition-all font-mono font-bold placeholder:font-normal placeholder:tracking-wide"
                                />
                                <button
                                  onClick={handleApplyCoupon}
                                  disabled={couponState === "loading" || !couponInput.trim()}
                                  className="px-5 py-3 bg-black text-white rounded-2xl text-[9px] font-bold tracking-widest hover:bg-pink-600 transition-all disabled:bg-gray-100 disabled:text-gray-400 flex items-center gap-2"
                                >
                                  {couponState === "loading" ? <Loader2 size={13} className="animate-spin" /> : "OK"}
                                </button>
                              </div>
                              {couponState === "error" && (
                                <motion.p
                                  initial={{ opacity: 0, y: -4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="text-[9px] font-bold text-red-500 tracking-widest flex items-center gap-1.5 pl-1"
                                >
                                  <AlertCircle size={10} /> {couponMessage}
                                </motion.p>
                              )}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </motion.div>
                ) : (
                  <motion.div key="ship-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6">
                    <div className="grid grid-cols-1 gap-5">
                      <div className="space-y-2">
                        <label className="text-[8px] font-bold tracking-widest text-gray-400">NOME COMPLETO</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                          <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-xs tracking-widest outline-none focus:border-pink-500 transition-all" placeholder="COMO PODEMOS TE CHAMAR?" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] font-bold tracking-widest text-gray-400">WHATSAPP</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                          <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-xs tracking-widest outline-none focus:border-pink-500 transition-all" placeholder="(00) 00000-0000" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] font-bold tracking-widest text-gray-400">CEP</label>
                        <input type="text" name="cep" value={formData.cep} onChange={handleInputChange} maxLength={8} className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 text-xs tracking-widest outline-none focus:border-pink-500 transition-all font-mono" placeholder="00000000" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] font-bold tracking-widest text-gray-400">ENDEREÇO DE ENTREGA</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={14} />
                          <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-xs tracking-widest outline-none focus:border-pink-500 transition-all" placeholder="RUA / AVENIDA" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <input type="text" name="number" value={formData.number} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 text-xs tracking-widest outline-none focus:border-pink-500 transition-all" placeholder="NÚMERO" />
                        <input type="text" name="district" value={formData.district} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 text-xs tracking-widest outline-none focus:border-pink-500 transition-all" placeholder="BAIRRO" />
                      </div>
                      <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 text-xs tracking-widest outline-none focus:border-pink-500 transition-all" placeholder="CIDADE / ESTADO" />

                      {/* SHIPPING UI */}
                      {isCalculatingShipping ? (
                        <div className="flex justify-center items-center gap-2 text-[10px] text-pink-500 font-bold uppercase tracking-widest py-6 border border-pink-100 bg-pink-50/30 rounded-2xl">
                           <Loader2 size={14} className="animate-spin" /> Buscando estimativa de envio...
                        </div>
                      ) : shippingOptions.length > 0 ? (
                        <div className="space-y-3 mt-2">
                           <label className="text-[8px] font-bold tracking-widest text-gray-400">ESTIMATIVA DE ENVIO (Confirmação no atendimento)</label>
                           {shippingOptions.map(opt => (
                              <div 
                                key={opt.id} 
                                onClick={() => setSelectedShipping(opt)}
                                className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                                  selectedShipping?.id === opt.id 
                                  ? "border-pink-500 bg-pink-50/20" 
                                  : "border-gray-100 bg-white hover:border-pink-200"
                                }`}
                              >
                                <div className="flex flex-col">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full border flex items-center justify-center ${selectedShipping?.id === opt.id ? "border-pink-500" : "border-gray-300"}`}>
                                      {selectedShipping?.id === opt.id && <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />}
                                    </div>
                                    <span className="text-xs font-bold text-gray-900">{opt.name}</span>
                                  </div>
                                  <span className="text-[9px] text-gray-400 tracking-widest uppercase mt-1 ml-5">Prazo estimado: {opt.days} dias úteis</span>
                                </div>
                                <span className="text-xs font-bold text-pink-500 bg-pink-50/50 px-3 py-1.5 rounded-full inline-block text-center min-w-[80px]">
                                  {opt.price === 0 ? "GRÁTIS" : `R$ ${opt.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`}
                                </span>
                              </div>
                           ))}
                        </div>
                      ) : null}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* FOOTER */}
            {cart.length > 0 && (
              <div className="px-8 mt-10 space-y-5 pt-8 border-t border-gray-50">
                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold tracking-[0.3em] text-gray-400">SUBTOTAL</span>
                    <span className="text-sm font-light text-gray-600">R$ {total.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
                  </div>

                  {appliedCoupon && discountAmount > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="flex justify-between items-center"
                    >
                      <span className="text-[10px] font-bold tracking-[0.3em] text-green-600 flex items-center gap-1.5">
                        <Tag size={10} /> {appliedCoupon.code} ({appliedCoupon.discount}%)
                      </span>
                      <span className="text-sm font-bold text-green-600">
                        - R$ {discountAmount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </span>
                    </motion.div>
                  )}

                  {selectedShipping && (
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold tracking-[0.3em] text-gray-400">FRETE ESTIMADO ({selectedShipping.name})</span>
                      <span className="text-sm font-light text-gray-600">
                        R$ {selectedShipping.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col gap-1 pt-2 border-t border-gray-50">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-bold tracking-[0.3em] text-gray-900">TOTAL ESTIMADO</span>
                      <span className="text-xl font-light text-gray-900">
                        R$ {(finalTotal + (selectedShipping?.price || 0)).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <p className="text-[7px] text-right font-bold tracking-widest text-pink-500 uppercase">
                      Confirmado no atendimento
                    </p>
                  </div>
                </div>

                {step === "cart" ? (
                  <button
                    onClick={() => setStep("shipping")}
                    className="w-full bg-black text-white py-5 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-pink-600 transition-all flex items-center justify-center gap-4 group"
                  >
                    Continuar Pedido <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={handleCheckout}
                      disabled={!isFormValid}
                      className={`w-full py-5 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase transition-all flex items-center justify-center gap-4 ${
                        isFormValid ? "bg-black text-white hover:bg-pink-600" : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      Enviar para o WhatsApp <CheckCircle2 size={14} />
                    </button>
                    <button
                      onClick={() => setStep("cart")}
                      className="w-full py-4 text-[9px] font-bold tracking-widest text-gray-400 hover:text-black transition-all flex items-center justify-center gap-2"
                    >
                      <ChevronLeft size={12} /> VOLTAR PARA O CARRINHO
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
