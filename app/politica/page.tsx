"use client";
import React from "react";
import Link from "next/link";
import { ChevronLeft, Truck, RefreshCw, Shield, Clock, MapPin, AlertCircle } from "lucide-react";
import Footer from "@/components/Footer";

export default function PoliticaPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-400 uppercase hover:text-pink-500 transition-colors mb-8">
            <ChevronLeft size={14} /> Voltar ao Site
          </Link>
          <div className="space-y-2">
            <span className="text-[10px] font-bold tracking-[0.4em] text-pink-500 uppercase">Informações Importantes</span>
            <h1 className="text-4xl md:text-5xl font-thin tracking-tight uppercase">Política da Loja</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16 space-y-16">

        {/* Entregas */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center">
              <Truck size={22} className="text-pink-500" />
            </div>
            <h2 className="text-2xl font-light tracking-tight uppercase">Política de Entrega</h2>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-start gap-4">
              <Clock size={18} className="text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-2">Prazo de Envio</h3>
                <p className="text-sm font-light text-gray-600 leading-relaxed">
                  Os pedidos são enviados em até <strong>3 dias úteis</strong> após a confirmação do pagamento. 
                  O prazo de entrega varia de acordo com a região e a transportadora escolhida.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-50" />
            <div className="flex items-start gap-4">
              <MapPin size={18} className="text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-2">Área de Cobertura</h3>
                <p className="text-sm font-light text-gray-600 leading-relaxed">
                  Realizamos entregas para <strong>todo o Brasil</strong>. O valor do frete é calculado de acordo 
                  com o CEP de destino e é informado no momento da finalização do pedido.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-50" />
            <div className="flex items-start gap-4">
              <Shield size={18} className="text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-2">Rastreamento</h3>
                <p className="text-sm font-light text-gray-600 leading-relaxed">
                  Após o envio, você receberá o código de rastreamento via <strong>WhatsApp</strong> para acompanhar 
                  a entrega em tempo real.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trocas e Devoluções */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center">
              <RefreshCw size={22} className="text-pink-500" />
            </div>
            <h2 className="text-2xl font-light tracking-tight uppercase">Trocas e Devoluções</h2>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-start gap-4">
              <AlertCircle size={18} className="text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-2">Prazo para Troca</h3>
                <p className="text-sm font-light text-gray-600 leading-relaxed">
                  Aceitamos trocas em até <strong>7 dias corridos</strong> após o recebimento do produto, 
                  desde que o item esteja lacrado e em sua embalagem original.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-50" />
            <div className="flex items-start gap-4">
              <RefreshCw size={18} className="text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-2">Produtos com Defeito</h3>
                <p className="text-sm font-light text-gray-600 leading-relaxed">
                  Caso o produto apresente defeito de fabricação, a troca será realizada <strong>sem custo adicional</strong>. 
                  Entre em contato pelo nosso WhatsApp com fotos do produto para iniciar o processo.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-50" />
            <div className="flex items-start gap-4">
              <Shield size={18} className="text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-2">Como Solicitar</h3>
                <p className="text-sm font-light text-gray-600 leading-relaxed">
                  Para solicitar uma troca ou devolução, entre em contato pelo nosso{" "}
                  <a 
                    href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma troca/devolução." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-pink-500 font-bold hover:underline"
                  >
                    WhatsApp
                  </a>{" "}
                  informando o código do pedido e o motivo da solicitação.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Aviso */}
        <div className="bg-pink-50/50 border border-pink-100 rounded-[2rem] p-8 md:p-12 text-center space-y-3">
          <p className="text-sm font-light text-gray-700 leading-relaxed">
            Dúvidas? Estamos aqui para ajudar! Fale com a gente pelo nosso Instagram{" "}
            <a href="https://www.instagram.com/garoyalbeauty/" target="_blank" rel="noopener noreferrer" className="text-pink-500 font-bold hover:underline">
              @garoyalbeauty
            </a>{" "}
            ou pelo WhatsApp.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
