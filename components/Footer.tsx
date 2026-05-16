import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        {/* Marca */}
        <div className="col-span-1">
          <div className="mb-6">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase">Garoyal</h2>
            <span className="text-[9px] font-bold tracking-[0.5em] text-pink-500 uppercase">Beauty</span>
          </div>
          <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
            Cosméticos premium feitos para realçar a sua beleza natural. Gloss, cuidados capilares e muito mais.
          </p>
          {/* Instagram */}
          <a
            href="https://www.instagram.com/garoyalbeauty/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-gray-400 hover:text-pink-500 transition-colors group"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
            <span className="text-xs font-bold tracking-widest uppercase">@garoyalbeauty</span>
          </a>
        </div>

        {/* Coleções */}
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-6">Coleções</h4>
          <ul className="space-y-4 text-sm font-light text-gray-300">
            <li><a href="/" className="hover:text-pink-500 transition-colors">Novidades</a></li>
            <li><a href="/" className="hover:text-pink-500 transition-colors">Gloss Collection</a></li>
            <li><a href="/" className="hover:text-pink-500 transition-colors">Gloss LED</a></li>
            <li><a href="/" className="hover:text-pink-500 transition-colors">Mini Gloss</a></li>
            <li><a href="/" className="hover:text-pink-500 transition-colors">Linha Capilar</a></li>
          </ul>
        </div>

        {/* Informações */}
        <div>
          <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-6">Informações</h4>
          <ul className="space-y-4 text-sm font-light text-gray-300">
            <li><Link href="/politica" className="hover:text-pink-500 transition-colors">Política de Entrega</Link></li>
            <li><Link href="/politica" className="hover:text-pink-500 transition-colors">Trocas e Devoluções</Link></li>
            <li>
              <a
                href="https://wa.me/5551993156969?text=Olá! Gostaria de saber mais sobre os produtos Garoyal Beauty."
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition-colors"
              >
                Fale Conosco
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light text-gray-500">
        <p>&copy; {new Date().getFullYear()} Garoyal Beauty. Todos os direitos reservados.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/politica" className="hover:text-white transition-colors">Política de Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
