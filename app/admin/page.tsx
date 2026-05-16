"use client";
// Trigger recompilation for 3-level hierarchy update
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Trash, ImageIcon, CheckCircle, Package, Sparkles, PlusCircle,
  Upload, Camera, Loader2, X, PlusSquare, Edit3, Eye, EyeOff, Tag, Clock, Copy, Check,
  ShoppingBag, Search, CreditCard, XCircle, MapPin, Phone, Lock, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Droplets, Heart, Star
} from "lucide-react";
import ImageCropper from "@/components/ImageCropper";

interface Product {
  id: string;
  name: string;
  flavor: string;
  price: string;
  desc: string;
  active: boolean;
  stock: number;
  category: string;
  sectionId?: string;
  modelId?: string;
  full_desc: string;
  benefits: string;
  usage: string;
  ingredients: string;
  images: string[];
  src: string;
}



interface Model {
  id: string;
  sectionId: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  order: number;
  active: boolean;
  benefit1?: string;
  benefit2?: string;
  benefit3?: string;
  benefit4?: string;
}

interface Banner {
  src: string;
  link: string;
  location: string;
}

interface Coupon {
  id: string;
  code: string;
  discount: number;
  expiresAt: string;
  active: boolean;
  scope: "site" | "page" | "product";
  scopeValue: string;
}

interface Section {
  id: string;
  title: string;
  subtitle: string;
}

interface Database extends Record<string, any> {
  gloss: Product[];
  news: Product[];
  future: Product[];
  banners: Banner[];
  coupons: Coupon[];
  sections: Section[];
  models: Model[];
}

interface CroppingInfo {
  src: string;
  type: string;
  id?: string;
  index?: number;
  target: "cover" | "gallery" | "banner" | "gallery-edit";
  galleryIndex?: number;
  aspect: number;
}

// "future" and "banners" swapped as requested
const CATEGORIES = [
  { id: "news", label: "Novidades", icon: Sparkles },
  { id: "gloss", label: "Gloss Collection", icon: Package },
  { id: "future", label: "Produtos Capilar", icon: PlusCircle },
  { id: "banners", label: "Campanhas (Banners)", icon: ImageIcon },
  { id: "cupons", label: "Cupons de Desconto", icon: Tag },
  { id: "pedidos", label: "Gestão de Pedidos", icon: ShoppingBag },
];



export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState(false);

  const [db, setDb] = useState<Database | null>(null);
  const [activeTab, setActiveTab] = useState<string>("gloss");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [croppingInfo, setCroppingInfo] = useState<CroppingInfo | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchOrderId, setSearchOrderId] = useState("");
  const [searchedOrder, setSearchedOrder] = useState<any>(null);
  const [isUpdatingOrder, setIsUpdatingOrder] = useState(false);
  const [ordersHistory, setOrdersHistory] = useState<any[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [expandedModels, setExpandedModels] = useState<Record<string, boolean>>({});
  const [confirmModal, setConfirmModal] = useState<{ message: string; onConfirm: () => void } | null>(null);

  const showConfirm = (message: string, onConfirm: () => void) => {
    setConfirmModal({ message, onConfirm });
  };

  // Verificar sessão ao montar
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("garoyal-admin-auth") === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser === "GABEAUTY" && loginPass === "GABEAUTY051") {
      setIsAuthenticated(true);
      setLoginError(false);
      sessionStorage.setItem("garoyal-admin-auth", "true");
    } else {
      setLoginError(true);
    }
  };

  const copyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // AUTO-SAVE LOGIC ⚡️
  useEffect(() => {
    if (!db) return;

    const timeout = setTimeout(() => {
      handleSave(db);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [db]);

  useEffect(() => {
    if (!isAuthenticated) return;
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        // Ensure core structure exists
        const sections = data.sections || [
          { id: "news", title: "Novidades", subtitle: "Recém Chegados" },
          { id: "gloss", title: "Gloss Collection", subtitle: "Garoyal Beauty" },
          { id: "future", title: "Produtos Capilar", subtitle: "Cuidados Especiais" }
        ];
        setDb({
          ...data,
          sections,
          coupons: data.coupons || [],
          collections: data.collections || [],
          models: data.models || [],
        });
      });
  }, [isAuthenticated]);

  const fetchOrdersHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (res.ok) setOrdersHistory(data);
    } catch (err) {
      console.error("Erro ao buscar histórico:", err);
    }
    setIsLoadingHistory(false);
  };

  useEffect(() => {
    if (isAuthenticated && activeTab === "pedidos") {
      fetchOrdersHistory();
    }
  }, [isAuthenticated, activeTab]);

  // ────── TELA DE LOGIN ──────
  if (!isAuthenticated) {
    return (
      <div className="h-screen bg-[#0A0A0A] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-sm"
        >
          {/* Logo */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-light tracking-[0.4em] text-white uppercase">Garoyal</h1>
            <span className="text-[9px] font-bold tracking-[0.6em] text-pink-500 uppercase">Admin Center</span>
          </div>

          {/* Card */}
          <form onSubmit={handleLogin} className="bg-white/5 backdrop-blur border border-white/10 rounded-[2rem] p-10 space-y-6">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                <Lock size={22} className="text-pink-500" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold tracking-widest text-white/40 uppercase">Usuário</label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => { setLoginUser(e.target.value.toUpperCase()); setLoginError(false); }}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-sm text-white tracking-widest outline-none focus:border-pink-500 transition-all uppercase font-mono"
                placeholder="USUÁRIO"
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold tracking-widest text-white/40 uppercase">Senha</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => { setLoginPass(e.target.value); setLoginError(false); }}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-sm text-white tracking-widest outline-none focus:border-pink-500 transition-all font-mono"
                placeholder="••••••••"
              />
            </div>

            {loginError && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] font-bold text-red-500 tracking-widest text-center uppercase"
              >
                Credenciais inválidas
              </motion.p>
            )}

            <button
              type="submit"
              className="w-full bg-white text-black py-4 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-pink-500 hover:text-white transition-all"
            >
              Entrar no Painel
            </button>
          </form>

          <p className="text-center text-[8px] text-white/20 tracking-widest mt-8 uppercase">
            Garoyal Beauty © {new Date().getFullYear()} — Acesso Restrito
          </p>
        </motion.div>
      </div>
    );
  }


  const handleSave = async (updatedDb: Database) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedDb),
      });
      if (res.ok) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (error) {
      console.error("Erro ao salvar:", error);
    }
    setIsSaving(false);
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: string,
    target: CroppingInfo["target"],
    id?: string,
    index?: number,
    galleryIndex?: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCroppingInfo({
        src: reader.result as string,
        type,
        target,
        id,
        index,
        galleryIndex,
        aspect: type === "banners" ? 1920 / 700 : 4 / 5,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const onCropComplete = async (croppedBlob: Blob) => {
    if (!croppingInfo || !db) return;
    const { type, id, index, galleryIndex, target } = croppingInfo;
    const uploadId = id ? `${id}-${target}-${galleryIndex ?? "new"}` : `banner-${index}`;
    setIsUploading(uploadId);
    setCroppingInfo(null);
    const formData = new FormData();
    formData.append("file", new File([croppedBlob], `upload_${Date.now()}.jpg`, { type: "image/jpeg" }));
    formData.append("type", type);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setDb((prev) => {
          if (!prev) return prev;
          const newDb = JSON.parse(JSON.stringify(prev));
          if (target === "banner" && typeof index === "number") {
            newDb.banners[index].src = data.path;
          } else if (id) {
            const tab = activeTab as keyof Database;
            const list = newDb[tab] as Product[];
            const product = list.find((p: Product) => p.id === id);
            if (product) {
              if (target === "cover") product.src = data.path;
              else if (target === "gallery") product.images = [...(product.images || []), data.path];
              else if (target === "gallery-edit" && typeof galleryIndex === "number")
                product.images[galleryIndex] = data.path;
            }
          }
          return newDb;
        });
      }
    } catch (error) {
      console.error("Erro no upload:", error);
    }
    setIsUploading(null);
  };

  const addProduct = (mdlId?: string) => {
    if (!db) return;
    if (activeTab === "banners") {
      const newBanners = [{ src: "/placeholder-banner.png", link: "#", location: "novidades" }, ...(db.banners || [])];
      setDb({ ...db, banners: newBanners });
      return;
    }
    if (activeTab === "cupons") {
      const now = new Date();
      now.setDate(now.getDate() + 7);
      const newCoupon: Coupon = {
        id: `coup-${Date.now()}`,
        code: "NOVO10",
        discount: 10,
        expiresAt: now.toISOString().slice(0, 16),
        active: true,
        scope: "site",
        scopeValue: "",
      };
      setDb({ ...db, coupons: [newCoupon, ...(db.coupons || [])] });
      return;
    }

    const targetSection = activeTab === "gerenciar" ? "gloss" : activeTab;

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: "Novo Produto",
      flavor: "Variação",
      price: "R$ 0,00",
      desc: "Breve descrição",
      active: true,
      stock: 50,
      category: targetSection,
      modelId: mdlId || "",
      full_desc: "Descrição completa do produto...",
      benefits: "Lista de benefícios...",
      usage: "Como usar o produto...",
      ingredients: "Composição química...",
      src: "/placeholder.png",
      images: [],
    };
    setDb({ ...db, [targetSection]: [newProduct, ...((db[targetSection as keyof Database] as Product[]) || [])] });
  };

  const updateProduct = (id: string, field: keyof Product, value: any) => {
    setDb((prev) => {
      if (!prev) return prev;
      const newDb = { ...prev };
      const sectionsToSearch = ["news", "gloss", "future", ...(prev.sections || []).map(s => s.id)];

      sectionsToSearch.forEach((sec) => {
        const list = newDb[sec as keyof Database] as Product[];
        if (list && Array.isArray(list) && list.some(p => p.id === id)) {
          newDb[sec as keyof Database] = list.map((p) => (p.id === id ? { ...p, [field]: value } : p));
        }
      });
      return newDb;
    });
  };

  const deleteGalleryPhoto = (productId: string, photoIndex: number) => {
    setDb((prev) => {
      if (!prev) return prev;
      const newDb = { ...prev };
      const sectionsToSearch = ["news", "gloss", "future", ...(prev.sections || []).map(s => s.id)];

      sectionsToSearch.forEach((sec) => {
        const list = newDb[sec as keyof Database] as Product[];
        if (list && Array.isArray(list) && list.some(p => p.id === productId)) {
          newDb[sec as keyof Database] = list.map((p) => {
            if (p.id === productId) return { ...p, images: (p.images || []).filter((_, i) => i !== photoIndex) };
            return p;
          });
        }
      });
      return newDb;
    });
  };

  const deleteProduct = (id: string) => {
    if (!db) return;
    showConfirm("Tem certeza que deseja excluir este produto?", () => {
      setDb((prev) => {
        if (!prev) return prev;
        const newDb = { ...prev };
        const sectionsToSearch = ["news", "gloss", "future", "banners", ...(prev.sections || []).map(s => s.id)];

        sectionsToSearch.forEach((sec) => {
          if (sec === "banners") {
            newDb.banners = (prev.banners || []).filter((_, i) => i.toString() !== id);
          } else {
            const list = newDb[sec as keyof Database] as Product[];
            if (list) {
              newDb[sec as keyof Database] = list.filter((p) => p.id !== id);
            }
          }
        });
        return newDb;
      });
    });
  };

  const duplicateProduct = (product: Product) => {
    if (!db) return;
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      name: `${product.name} (Cópia)`,
      active: false,
    };
    const targetSection = (activeTab === "colecoes" || activeTab === "gerenciar") ? "gloss" : activeTab;
    setDb({ ...db, [targetSection]: [newProduct, ...((db[targetSection as keyof Database] as Product[]) || [])] });
  };

  const updateBanner = (index: number, field: keyof Banner, value: string) => {
    setDb((prev) => {
      if (!prev) return prev;
      const newBanners = [...(prev.banners || [])];
      newBanners[index] = { ...newBanners[index], [field]: value };
      return { ...prev, banners: newBanners };
    });
  };

  // ──────────────── COUPON HELPERS ────────────────
  const updateCoupon = (id: string, field: keyof Coupon, value: any) => {
    setDb((prev) => {
      if (!prev) return prev;
      const updated = prev.coupons.map((c) => (c.id === id ? { ...c, [field]: value } : c));
      return { ...prev, coupons: updated };
    });
  };

  const deleteCoupon = (id: string) => {
    showConfirm("Excluir este cupom?", () => {
      setDb((prev) => {
        if (!prev) return prev;
        return { ...prev, coupons: prev.coupons.filter((c) => c.id !== id) };
      });
    });
  };

  const formatPrice = (value: string) => {
    const clean = value.replace(/\D/g, "");
    const cents = parseInt(clean || "0");
    return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  const getCouponStatus = (coupon: Coupon) => {
    if (!coupon.active) return { label: "INATIVO", color: "bg-gray-100 text-gray-400" };
    if (new Date(coupon.expiresAt) < new Date()) return { label: "EXPIRADO", color: "bg-red-50 text-red-500" };
    return { label: "ATIVO", color: "bg-green-50 text-green-600" };
  };

  // ──────────────── SECTION MANAGEMENT ────────────────
  const addSection = () => {
    if (!db) return;
    const newId = `col-${Date.now()}`;
    const newSection: Section = { id: newId, title: "Nova Coleção", subtitle: "Garoyal Beauty" };
    setDb({
      ...db,
      sections: [...(db.sections || []), newSection],
      [newId]: [] // Initialize empty product list for this section
    });
    setActiveTab(newId);
  };

  const updateSection = (id: string, field: keyof Section, value: string) => {
    if (!db) return;
    const updatedSections = db.sections.map(s => s.id === id ? { ...s, [field]: value } : s);
    setDb({ ...db, sections: updatedSections });
  };

  const moveSection = (index: number, direction: "up" | "down") => {
    if (!db) return;
    const newSections = [...db.sections];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newSections.length) return;

    [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
    setDb({ ...db, sections: newSections });
  };

  const deleteSection = (id: string) => {
    if (!db) return;
    showConfirm("Tem certeza que deseja excluir esta coleção e todos os seus produtos?", () => {
      const rest = { ...db } as any;
      delete rest[id];
      const updatedSections = db.sections.filter(s => s.id !== id);
      setDb({ ...rest, sections: updatedSections } as Database);
      setActiveTab("news");
    });
  };



  // ──────────────── COLLECTION CRUD ────────────────
  const generateSlug = (name: string) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  // ──────────────── MODEL CRUD ────────────────
  const addModel = (sectionId: string) => {
    if (!db) return;
    const newModel: Model = {
      id: `mdl-${Date.now()}`,
      sectionId,
      name: "Novo Modelo",
      slug: "novo-modelo",
      description: "",
      image: "",
      order: (db.models || []).filter(m => m.sectionId === sectionId).length,
      active: true,
      benefit1: "Brilho Intenso",
      benefit2: "Hidratação Prolongada",
      benefit3: "Sensação Confortável",
      benefit4: "Fragrâncias Irresistíveis",
    };
    setDb({ ...db, models: [...(db.models || []), newModel] });
    setExpandedModels(prev => ({ ...prev, [newModel.id]: true }));
  };

  const updateModel = (id: string, field: keyof Model, value: any) => {
    if (!db) return;
    const updated = (db.models || []).map(m => {
      if (m.id !== id) return m;
      const newM = { ...m, [field]: value };
      if (field === "name") newM.slug = generateSlug(value as string);
      return newM;
    });
    setDb({ ...db, models: updated });
  };

  const deleteModel = (id: string) => {
    if (!db) return;
    showConfirm("Excluir este modelo e desvincular produtos?", () => {
      const updatedModels = (db.models || []).filter(m => m.id !== id);
      
      const newDb = { ...db, models: updatedModels };
      const sectionsToSearch = ["news", "gloss", "future", ...(db.sections || []).map(s => s.id)];
      sectionsToSearch.forEach((sec) => {
        const list = (newDb as any)[sec] as Product[];
        if (list && Array.isArray(list)) {
          (newDb as any)[sec] = list.map((p) => (p.modelId === id ? { ...p, modelId: "" } : p));
        }
      });
      
      setDb(newDb);
    });
  };

  // Get all products across all sections that belong to a model




  const toggleModelExpand = (id: string) => {
    setExpandedModels(prev => {
      const isCurrentlyExpanded = prev[id] !== false;
      return { ...prev, [id]: !isCurrentlyExpanded };
    });
  };

  // ──────────────── ORDER HELPERS ────────────────
  const handleSearchOrder = async () => {
    if (!searchOrderId) return;
    setIsUpdatingOrder(true);
    try {
      const res = await fetch(`/api/orders?id=${searchOrderId}`);
      const data = await res.json();
      if (res.ok) setSearchedOrder(data);
      else alert("Pedido não encontrado.");
    } catch (err) {
      console.error(err);
    }
    setIsUpdatingOrder(false);
  };

  const handleUpdateOrderStatus = async (status: string) => {
    if (!searchedOrder) return;
    setIsUpdatingOrder(true);
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: searchedOrder.id, status }),
      });
      if (res.ok) {
        setSearchedOrder({ ...searchedOrder, status });
        if (status === "confirmado") {
          // Atualizar banco local para refletir estoque e evitar sobrescrita
          fetch("/api/products")
            .then((res) => res.json())
            .then((data) => setDb(data));
          alert("Pagamento Confirmado! O estoque foi reduzido e sincronizado.");
        }
      }
    } catch (err) {
      console.error(err);
    }
    setIsUpdatingOrder(false);
  };

  if (!db)
    return (
      <div className="h-screen bg-[#FDFBF7] flex items-center justify-center text-gray-400 uppercase tracking-widest font-light">
        Garoyal Experience...
      </div>
    );

  return (
    <main className="min-h-screen bg-[#FDFBF7] font-light text-gray-900 uppercase flex">
      {croppingInfo && (
        <ImageCropper
          image={croppingInfo.src}
          aspect={croppingInfo.aspect}
          onCropComplete={onCropComplete}
          onCancel={() => setCroppingInfo(null)}
        />
      )}

      {/* ── SIDEBAR ── */}
      <aside className="fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-100 shadow-sm z-50 flex flex-col">
        {/* Logo */}
        <div className="flex items-center gap-3 px-8 py-6 border-b border-gray-100">
          <Package className="w-5 h-5 text-pink-500" />
          <span className="text-sm font-light tracking-[0.2em]">GAROYAL ADMIN</span>
        </div>

        {/* Status */}
        <div className="px-8 py-4 border-b border-gray-50">
          <div className="flex items-center gap-3">
            {isSaving ? (
              <>
                <Loader2 size={12} className="animate-spin text-pink-500" />
                <span className="text-[9px] font-bold tracking-widest text-gray-400">SALVANDO...</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                <span className="text-[9px] font-bold tracking-widest text-gray-500">SINCRONIZADO</span>
              </>
            )}
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex flex-col gap-1 p-4 flex-grow overflow-y-auto">

          {/* Dynamic Sections (Vitrines) */}
          {(db?.sections || []).map((s) => (
            <button
              key={s.id}
              onClick={() => { setActiveTab(s.id); }}
              className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-bold tracking-[0.15em] transition-all text-left ${activeTab === s.id
                  ? "bg-pink-50 text-pink-600 shadow-sm"
                  : "text-gray-400 hover:bg-gray-50 hover:text-gray-700"
                }`}
            >
              <Package size={16} className={activeTab === s.id ? "text-pink-500" : "text-gray-300"} />
              {s.title}
            </button>
          ))}

          <div className="h-px bg-gray-50 my-2" />

          {[
            { id: "banners", label: "Banners", icon: ImageIcon },
            { id: "cupons", label: "Cupons", icon: Tag },
            { id: "pedidos", label: "Pedidos", icon: ShoppingBag },
            { id: "gerenciar", label: "Gerenciar", icon: Edit3 },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveTab(cat.id); }}
              className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-bold tracking-[0.15em] transition-all text-left ${activeTab === cat.id
                  ? "bg-gray-900 text-white shadow-lg"
                  : "text-gray-400 hover:bg-gray-50 hover:text-gray-700"
                }`}
            >
              <cat.icon size={16} className={activeTab === cat.id ? "text-white" : "text-gray-300"} />
              {cat.label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-gray-100">
          <p className="text-[8px] text-gray-300 tracking-widest">GAROYAL BEAUTY © 2025</p>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 ml-64 min-h-screen pb-24">
        {/* Top bar */}
        <div className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100 px-12 h-20 flex items-center justify-between shadow-sm">
          <div className="space-y-0.5">
            <p className="text-[9px] tracking-[0.3em] text-pink-500 font-bold">GESTÃO E-COMMERCE REAL</p>
            <h1 className="text-2xl font-thin tracking-tight">
              {activeTab === "gerenciar" ? "GERENCIAR" :
                (db?.sections || []).find(s => s.id === activeTab)?.title?.toUpperCase() ||
                CATEGORIES.find(c => c.id === activeTab)?.label?.toUpperCase() || activeTab.toUpperCase()}
            </h1>
          </div>
          {activeTab !== "pedidos" && activeTab !== "gerenciar" && (
            <button
              onClick={() => addProduct()}
              className="flex items-center gap-3 px-8 py-3 bg-white border border-gray-200 text-gray-900 rounded-full text-[10px] font-bold tracking-widest uppercase hover:border-pink-500 hover:text-pink-500 transition-all"
            >
              <Plus size={16} /> Adicionar Novo
            </button>
          )}
        </div>

        {/* Content area */}
        <div className="px-12 mt-12">

          {activeTab === "banners" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {(db.banners || []).map((banner, index) => (
                <motion.div key={index} layout className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
                  <div className="aspect-[1920/700] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 relative group">
                    <img src={`${banner.src}?v=${Date.now()}`} className="w-full h-full object-cover" alt="Banner" />
                    <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, "banners", "banner", undefined, index)} />
                      <div className="bg-white px-6 py-3 rounded-full flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-900 uppercase">
                        {isUploading === `banner-${index}` ? <Loader2 size={16} className="animate-spin text-pink-500" /> : <Upload size={14} />}
                        Trocar Arte
                      </div>
                    </label>
                  </div>
                  <div className="space-y-1 col-span-2">
                    <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Link de Destino</label>
                    <input type="text" value={banner.link} onChange={(e) => updateBanner(index, "link", e.target.value)} className="w-full border-b border-gray-100 py-2 outline-none text-sm lowercase bg-transparent" />
                  </div>
                  <div className="flex justify-end pt-2">
                    <button onClick={() => deleteProduct(index.toString())} className="p-3 bg-red-50 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all">
                      <Trash size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* ── CUPONS ── */}
          {activeTab === "cupons" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence>
                {(db.coupons || []).map((coupon) => {
                  const status = getCouponStatus(coupon);
                  return (
                    <motion.div
                      key={coupon.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6 relative overflow-hidden"
                    >
                      {/* decorative stripe */}
                      <div className={`absolute top-0 left-0 right-0 h-1 ${coupon.active && new Date(coupon.expiresAt) > new Date() ? "bg-gradient-to-r from-pink-400 to-rose-500" : "bg-gray-200"}`} />

                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-2xl ${coupon.active ? "bg-pink-50" : "bg-gray-50"}`}>
                            <Tag size={20} className={coupon.active ? "text-pink-500" : "text-gray-300"} />
                          </div>
                          <div>
                            <p className="text-base font-bold tracking-[0.2em] font-mono">{coupon.code}</p>
                            <p className="text-[10px] text-gray-400">{coupon.discount}% de desconto</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateCoupon(coupon.id, "active", !coupon.active)}
                            className={`p-3 rounded-full transition-all ${coupon.active ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-400"}`}
                          >
                            {coupon.active ? <Eye size={16} /> : <EyeOff size={16} />}
                          </button>
                          <button onClick={() => deleteCoupon(coupon.id)} className="p-3 bg-red-50 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all">
                            <Trash size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Status badge */}
                      <span className={`inline-flex items-center gap-2 text-[9px] font-bold tracking-widest px-4 py-2 rounded-full ${status.color}`}>
                        <Clock size={10} /> {status.label}
                      </span>

                      {/* Fields */}
                      <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Código do Cupom</label>
                          <input
                            type="text"
                            value={coupon.code}
                            onChange={(e) => updateCoupon(coupon.id, "code", e.target.value.toUpperCase().replace(/\s/g, ""))}
                            className="w-full border-b border-gray-100 py-2 outline-none text-sm font-mono font-bold tracking-widest bg-transparent"
                            placeholder="EX: BEAUTY20"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Desconto (%)</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="1"
                              max="100"
                              value={coupon.discount}
                              onChange={(e) => updateCoupon(coupon.id, "discount", Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
                              className="w-full border-b border-gray-100 py-2 outline-none text-xl font-thin bg-transparent"
                            />
                            <span className="text-gray-300 text-xl">%</span>
                          </div>
                        </div>
                        <div className="col-span-2 space-y-1">
                          <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Expira em</label>
                          <input
                            type="datetime-local"
                            value={coupon.expiresAt}
                            onChange={(e) => updateCoupon(coupon.id, "expiresAt", e.target.value)}
                            className="w-full border-b border-gray-100 py-2 outline-none text-xs bg-transparent text-gray-700"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Aplicar em</label>
                          <select
                            value={coupon.scope}
                            onChange={(e) => {
                              updateCoupon(coupon.id, "scope", e.target.value);
                              updateCoupon(coupon.id, "scopeValue", "");
                            }}
                            className="w-full border-b border-gray-100 py-2 outline-none text-[10px] font-bold text-pink-500 bg-transparent"
                          >
                            <option value="site">✨ Todo o Site</option>
                            <option value="page">📄 Página Específica</option>
                            <option value="product">📦 Produto Específico</option>
                          </select>
                        </div>

                        {coupon.scope === "page" && (
                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Qual Página?</label>
                            <select
                              value={coupon.scopeValue}
                              onChange={(e) => updateCoupon(coupon.id, "scopeValue", e.target.value)}
                              className="w-full border-b border-gray-100 py-2 outline-none text-xs font-bold text-pink-500 bg-transparent"
                            >
                              <option value="">Selecione...</option>
                              <option value="news">Novidades</option>
                              <option value="gloss">Gloss Collection</option>
                              <option value="future">Produtos Capilar</option>
                            </select>
                          </div>
                        )}

                        {coupon.scope === "product" && (
                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">ID do Produto</label>
                            <input
                              type="text"
                              value={coupon.scopeValue}
                              onChange={(e) => updateCoupon(coupon.id, "scopeValue", e.target.value)}
                              className="w-full border-b border-gray-100 py-2 outline-none text-xs font-mono bg-transparent"
                              placeholder="ex: prod-1774898973532"
                            />
                          </div>
                        )}

                        {coupon.scope === "site" && <div />}
                      </div>

                      {/* Preview */}
                      <div className="bg-gray-50 rounded-2xl p-4 text-[10px] text-gray-500 font-bold tracking-widest">
                        {coupon.scope === "site" && "✅ Aplica em todos os produtos do site"}
                        {coupon.scope === "page" && `✅ Aplica em produtos da categoria: ${coupon.scopeValue || "—"}`}
                        {coupon.scope === "product" && `✅ Aplica no produto: ${coupon.scopeValue || "—"}`}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {(db.coupons || []).length === 0 && (
                <div className="col-span-2 flex flex-col items-center justify-center py-24 gap-4 text-gray-300">
                  <Tag size={48} strokeWidth={1} />
                  <p className="text-xs tracking-widest">Nenhum cupom criado ainda.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "gerenciar" && (
            <div className="space-y-12 pb-32">

              {/* ── VISÃO PRINCIPAL: Seções ── */}
              {/* ── SEÇÕES (VITRINES DO SITE) ── */}
              <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="space-y-2">
                        <h3 className="text-3xl font-thin tracking-tighter">Vitrines do Site</h3>
                        <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Crie, renomeie e reordene as vitrines do seu site</p>
                      </div>
                      <button
                        onClick={addSection}
                        className="bg-gray-900 text-white px-8 py-5 rounded-full text-[10px] font-bold tracking-[0.2em] flex items-center gap-3 hover:bg-pink-600 transition-all active:scale-95 shadow-xl"
                      >
                        <PlusCircle size={18} /> NOVA COLEÇÃO
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      {(db.sections || []).map((section, index) => (
                        <motion.div
                          key={section.id}
                          layout
                          className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-8 group"
                        >
                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => moveSection(index, "up")}
                              disabled={index === 0}
                              className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 disabled:opacity-20"
                            >
                              <ChevronLeft size={20} className="rotate-90" />
                            </button>
                            <button
                              onClick={() => moveSection(index, "down")}
                              disabled={index === (db.sections || []).length - 1}
                              className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 disabled:opacity-20"
                            >
                              <ChevronRight size={20} className="rotate-90" />
                            </button>
                          </div>

                          <div className="grid grid-cols-2 flex-grow gap-6">
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Título da Seção (Site)</label>
                              <input
                                type="text"
                                value={section.title}
                                onChange={(e) => updateSection(section.id, "title", e.target.value)}
                                className="w-full border-b border-gray-100 py-3 outline-none text-xl font-thin bg-transparent focus:border-pink-500 transition-all"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">Subtítulo (Site)</label>
                              <input
                                type="text"
                                value={section.subtitle}
                                onChange={(e) => updateSection(section.id, "subtitle", e.target.value)}
                                className="w-full border-b border-gray-100 py-3 outline-none text-[10px] font-bold text-pink-500 bg-transparent tracking-widest uppercase focus:border-pink-500 transition-all"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100 text-center min-w-[120px]">
                              <span className="block text-[8px] font-bold text-gray-400 tracking-widest uppercase mb-1">Itens</span>
                              <span className="text-xl font-thin text-gray-900">{(db[section.id] || []).length}</span>
                            </div>
                            <button
                              onClick={() => deleteSection(section.id)}
                              className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                            >
                              <Trash size={20} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
            </div>
          )}

        {/* ── PRODUCTS (dynamic collections) ── */}
        {activeTab !== "banners" && activeTab !== "cupons" && activeTab !== "pedidos" && activeTab !== "gerenciar" && activeTab !== "colecoes" && (() => {
          const sectionProducts = ((db[activeTab as keyof Database] as Product[]) || []);
          const orphanProducts = sectionProducts.filter(p => !p.modelId);
          const modelsInSection = (db.models || []).filter(m => m.sectionId === activeTab).sort((a,b)=> a.order - b.order);

          const renderProductCard = (item: Product) => (
                <motion.div key={item.id} layout className="bg-white rounded-[2.5rem] p-12 border border-gray-100 shadow-sm flex flex-col xl:flex-row gap-16 relative">
                  <div className="absolute top-12 right-12 flex items-center gap-3">
                    {/* ID Badge with copy */}
                    <button
                      onClick={() => copyId(item.id)}
                      title="Copiar ID do produto"
                      className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-100 rounded-full text-[9px] font-mono text-gray-400 hover:border-pink-300 hover:text-pink-500 transition-all group"
                    >
                      {copiedId === item.id ? (
                        <><Check size={12} className="text-green-500" /><span className="text-green-500">Copiado!</span></>
                      ) : (
                        <><Copy size={12} /><span className="hidden md:inline">{item.id}</span><span className="md:hidden">ID</span></>
                      )}
                    </button>
                    <button
                      onClick={() => duplicateProduct(item)}
                      title="Duplicar Produto"
                      className="p-3 bg-pink-50 text-pink-500 rounded-full hover:bg-pink-500 hover:text-white transition-all shadow-sm"
                    >
                      <Copy size={18} />
                    </button>
                    <button onClick={() => updateProduct(item.id, "active", !item.active)} className={`p-3 rounded-full transition-all ${item.active ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-400"}`}>
                      {item.active ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                    <button onClick={() => deleteProduct(item.id)} className="p-3 bg-red-50 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all">
                      <Trash size={18} />
                    </button>
                  </div>

                  <div className="w-full xl:w-[400px] flex flex-col gap-8">
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Capa do Produto (Principal)</label>
                      <div className="aspect-[4/5] bg-gray-50 rounded-[2rem] overflow-hidden relative group border shadow-inner">
                        {item.src ? <img src={`${item.src}?v=${Date.now()}`} className="w-full h-full object-cover" alt={item.name} /> : <div className="w-full h-full flex items-center justify-center text-gray-300"><Camera size={40} /></div>}
                        <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, activeTab as string, "cover", item.id)} />
                          <div className="bg-white p-3 rounded-full text-gray-900 shadow-xl">
                            {isUploading === `${item.id}-cover-` ? <Loader2 size={24} className="animate-spin text-pink-500" /> : <Camera size={24} />}
                          </div>
                        </label>
                      </div>
                    </div>
                    <div className="space-y-4 border-t border-gray-100 pt-8">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Galeria de Detalhes</label>
                        <label className="cursor-pointer text-pink-500 hover:text-pink-600 transition-colors">
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, activeTab as string, "gallery", item.id)} />
                          <PlusSquare size={20} />
                        </label>
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                        {item.images?.map((img, idx) => (
                          <div key={idx} className="aspect-square bg-gray-50 rounded-xl overflow-hidden relative group shadow-sm border">
                            <img src={`${img}?v=${Date.now()}`} className="w-full h-full object-cover" alt={`${item.name} gallery ${idx}`} />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                              <label className="cursor-pointer p-1 text-white hover:text-pink-400 transition-colors">
                                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, activeTab as string, "gallery-edit", item.id, undefined, idx)} />
                                {isUploading === `${item.id}-gallery-edit-${idx}` ? <Loader2 size={12} className="animate-spin" /> : <Edit3 size={12} />}
                              </label>
                              <button onClick={() => deleteGalleryPhoto(item.id, idx)} className="p-1 text-red-400 hover:text-white transition-colors"><X size={12} /></button>
                            </div>
                          </div>
                        ))}
                        {isUploading?.includes(`${item.id}-gallery-new`) && (
                          <div className="aspect-square bg-gray-50 rounded-xl flex items-center justify-center border border-dashed border-gray-200">
                            <Loader2 size={20} className="animate-spin text-pink-400" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300">NOME DO PRODUTO</label><input type="text" value={item.name} onChange={(e) => updateProduct(item.id, "name", e.target.value)} className="w-full border-b border-gray-100 py-2 outline-none text-2xl font-thin tracking-tighter" /></div>
                        <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300">VALOR UNITÁRIO</label><input type="text" value={item.price} onChange={(e) => updateProduct(item.id, "price", formatPrice(e.target.value))} className="w-full border-b border-gray-100 py-2 outline-none text-2xl font-medium tracking-tighter" /></div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300 uppercase">Estoque Disponível</label><input type="number" value={item.stock} onChange={(e) => updateProduct(item.id, "stock", parseInt(e.target.value))} className="w-full border-b border-gray-100 py-2 outline-none text-xl font-mono" /></div>
                        <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300 uppercase">Variação/Aroma</label><input type="text" value={item.flavor} onChange={(e) => updateProduct(item.id, "flavor", e.target.value)} className="w-full border-b border-gray-100 py-2 outline-none text-xs text-pink-500 font-bold" /></div>
                      </div>

                      {/* ── MODELO ── */}
                      <div className="grid grid-cols-1 bg-pink-50/50 p-5 rounded-2xl border border-pink-100">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-pink-500 tracking-widest uppercase">Pertence ao Modelo (Pasta)</label>
                          <select
                            value={item.modelId || ""}
                            onChange={(e) => updateProduct(item.id, "modelId", e.target.value)}
                            className="w-full border-b border-pink-200 py-2 outline-none text-xs font-bold bg-transparent text-gray-700"
                          >
                            <option value="">— Solto na Vitrine (Raiz) —</option>
                            {(db.models || []).filter(m => m.sectionId === item.category).map(m => (
                              <option key={m.id} value={m.id}>{m.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300 uppercase">Resumo (Vitrines)</label><textarea rows={3} value={item.desc} onChange={(e) => updateProduct(item.id, "desc", e.target.value)} className="w-full bg-[#FAFAFA] p-6 rounded-2xl outline-none text-sm font-light resize-none" /></div>
                      <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300 uppercase">Apresentação Detalhada</label><textarea rows={6} value={item.full_desc} onChange={(e) => updateProduct(item.id, "full_desc", e.target.value)} className="w-full bg-[#FAFAFA] p-6 rounded-2xl outline-none text-sm leading-relaxed" /></div>
                    </div>
                    <div className="space-y-8">
                      <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300 uppercase">Benefícios (Separados por ;)</label><textarea rows={4} value={item.benefits} onChange={(e) => updateProduct(item.id, "benefits", e.target.value)} className="w-full bg-[#FAFAFA] p-6 rounded-2xl outline-none text-sm font-light leading-relaxed" /></div>
                      <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300 uppercase">Modo de Aplicação</label><textarea rows={4} value={item.usage} onChange={(e) => updateProduct(item.id, "usage", e.target.value)} className="w-full bg-[#FAFAFA] p-6 rounded-2xl outline-none text-sm font-light leading-relaxed" /></div>
                      <div className="space-y-1"><label className="text-[9px] font-bold text-gray-300 uppercase">Fórmula e Composição</label><textarea rows={4} value={item.ingredients} onChange={(e) => updateProduct(item.id, "ingredients", e.target.value)} className="w-full bg-[#FAFAFA] p-6 rounded-2xl outline-none text-[10px] font-mono leading-relaxed" /></div>
                    </div>
                  </div>
                </motion.div>
          );

          return (
            <div className="space-y-16">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <h3 className="text-3xl font-thin tracking-tighter">Modelos (Subpastas)</h3>
                  <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Crie modelos dentro desta vitrine para organizar os produtos</p>
                </div>
                <button 
                  onClick={() => addModel(activeTab)} 
                  className="bg-gray-900 text-white px-8 py-4 rounded-full text-[10px] font-bold tracking-[0.2em] flex items-center gap-3 hover:bg-pink-600 transition-all active:scale-95 shadow-xl"
                >
                  <PlusCircle size={18} /> NOVO MODELO
                </button>
              </div>

              {modelsInSection.map(model => {
                const modelProducts = sectionProducts.filter(p => p.modelId === model.id);
                return (
                  <div key={model.id} className="border border-gray-100 rounded-[3rem] p-8 md:p-12 bg-gray-50/30 space-y-8 shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 pb-8">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-white border border-gray-100 shadow-sm text-pink-500 rounded-2xl flex items-center justify-center">
                          <Package size={28} strokeWidth={1.5} />
                        </div>
                        <div className="space-y-1">
                          <input 
                            type="text" 
                            value={model.name} 
                            onChange={(e) => updateModel(model.id, "name", e.target.value)} 
                            className="text-3xl font-thin bg-transparent border-b border-transparent hover:border-gray-200 focus:border-pink-500 outline-none w-full max-w-md transition-colors"
                            placeholder="Nome do Modelo"
                          />
                          <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            {modelProducts.length} PRODUTOS NESTE MODELO
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => toggleModelExpand(model.id)} 
                          className="p-4 bg-white border border-gray-100 text-gray-400 rounded-2xl hover:bg-gray-50 transition-all shadow-sm flex items-center gap-2 group"
                          title={expandedModels[model.id] === false ? "Expandir" : "Recolher"}
                        >
                          {expandedModels[model.id] === false ? <ChevronDown size={18} className="group-hover:text-pink-500 transition-colors" /> : <ChevronUp size={18} className="group-hover:text-pink-500 transition-colors" />}
                        </button>
                        <button onClick={() => deleteModel(model.id)} className="p-4 bg-white border border-gray-100 text-red-500 rounded-2xl hover:bg-red-50 hover:border-red-100 transition-all shadow-sm">
                          <Trash size={18} />
                        </button>
                        <button onClick={() => addProduct(model.id)} className="bg-pink-50 text-pink-600 px-8 py-4 rounded-2xl text-[10px] font-bold tracking-widest uppercase hover:bg-pink-500 hover:text-white transition-all flex items-center gap-3 shadow-sm">
                          <Plus size={18} /> Adicionar Produto
                        </button>
                      </div>
                    </div>

                    {/* Benefits Bar (Editable) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-2 pt-4 border-t border-gray-100 bg-white/50 rounded-2xl p-6">
                       <div className="space-y-2">
                          <label className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2"><Sparkles size={12} className="text-pink-500" /> Benefício 1</label>
                          <input type="text" value={model.benefit1 || ""} placeholder="Brilho Intenso" onChange={(e) => updateModel(model.id, "benefit1", e.target.value)} className="w-full bg-transparent border-b border-gray-100 py-2 text-xs font-medium outline-none focus:border-pink-500 transition-colors" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2"><Droplets size={12} className="text-pink-500" /> Benefício 2</label>
                          <input type="text" value={model.benefit2 || ""} placeholder="Hidratação Prolongada" onChange={(e) => updateModel(model.id, "benefit2", e.target.value)} className="w-full bg-transparent border-b border-gray-100 py-2 text-xs font-medium outline-none focus:border-pink-500 transition-colors" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2"><Heart size={12} className="text-pink-500" /> Benefício 3</label>
                          <input type="text" value={model.benefit3 || ""} placeholder="Sensação Confortável" onChange={(e) => updateModel(model.id, "benefit3", e.target.value)} className="w-full bg-transparent border-b border-gray-100 py-2 text-xs font-medium outline-none focus:border-pink-500 transition-colors" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2"><Star size={12} className="text-pink-500" /> Benefício 4</label>
                          <input type="text" value={model.benefit4 || ""} placeholder="Fragrâncias Irresistíveis" onChange={(e) => updateModel(model.id, "benefit4", e.target.value)} className="w-full bg-transparent border-b border-gray-100 py-2 text-xs font-medium outline-none focus:border-pink-500 transition-colors" />
                       </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {expandedModels[model.id] !== false && (
                        <motion.div
                          key="products-container"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          {modelProducts.length === 0 ? (
                            <div className="py-12 text-center text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                              Nenhum produto cadastrado neste modelo
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 gap-12 pt-4">
                              <AnimatePresence mode="popLayout">
                                {modelProducts.map(renderProductCard)}
                              </AnimatePresence>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {orphanProducts.length > 0 && (
                <div className="border border-dashed border-gray-200 rounded-[3rem] p-8 md:p-12 space-y-8 mt-16">
                  <h4 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Produtos sem Modelo (Raiz)</h4>
                  <div className="grid grid-cols-1 gap-12">
                    <AnimatePresence>
                      {orphanProducts.map(renderProductCard)}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* ── ORDERS ── */}
        {activeTab === "pedidos" && (
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold tracking-[0.3em] text-gray-400">BUSCAR PEDIDO PELO CÓDIGO</label>
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={searchOrderId}
                    onChange={(e) => setSearchOrderId(e.target.value.toUpperCase())}
                    placeholder="EX: GB-12AB"
                    className="flex-grow bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-xl font-mono tracking-widest outline-none focus:border-pink-500 transition-all font-bold"
                  />
                  <button
                    onClick={handleSearchOrder}
                    disabled={isUpdatingOrder}
                    className="px-8 bg-gray-900 text-white rounded-2xl hover:bg-pink-600 transition-all disabled:bg-gray-100"
                  >
                    {isUpdatingOrder ? <Loader2 className="animate-spin" size={24} /> : <Search size={24} />}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {searchedOrder && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="pt-12 border-t border-gray-100 space-y-10"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <span className={`text-[9px] font-bold tracking-widest px-4 py-2 rounded-full ${searchedOrder.status === 'confirmado' ? 'bg-green-50 text-green-600' :
                            searchedOrder.status === 'recusado' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'
                          }`}>
                          Status: {searchedOrder.status.toUpperCase()}
                        </span>
                        <h4 className="text-3xl font-thin">{searchedOrder.customer_name}</h4>
                        <div className="flex items-center gap-2 text-pink-500 font-bold font-mono">
                          <Phone size={14} /> {searchedOrder.whatsapp}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-400 font-bold tracking-widest">TOTAL DO PEDIDO</p>
                        <p className="text-3xl font-light">R$ {searchedOrder.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-12 bg-gray-50/50 p-8 rounded-3xl border border-gray-100">
                      <div className="space-y-4">
                        <h5 className="text-[10px] font-bold tracking-widest text-gray-400 flex items-center gap-2">
                          <MapPin size={14} /> ENDEREÇO
                        </h5>
                        <div className="text-sm font-light leading-relaxed text-gray-600">
                          {searchedOrder.address.address}, {searchedOrder.address.number}<br />
                          {searchedOrder.address.district} - {searchedOrder.address.city}<br />
                          CEP: {searchedOrder.address.cep}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h5 className="text-[10px] font-bold tracking-widest text-gray-400 flex items-center gap-2">
                          <Package size={14} /> ITENS COMPRADOS
                        </h5>
                        <div className="space-y-2">
                          {searchedOrder.cart_items.map((item: any, idx: number) => (
                            <div key={idx} className="flex justify-between text-xs font-bold">
                              <span className="text-gray-900">{item.quantity}x {item.product.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => handleUpdateOrderStatus("confirmado")}
                        disabled={isUpdatingOrder || searchedOrder.status === 'confirmado'}
                        className="flex-grow bg-green-600 text-white py-5 rounded-2xl text-[10px] font-bold tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-green-700 transition-all disabled:opacity-50"
                      >
                        <CreditCard size={18} /> CONFIRMAR PAGAMENTO & REDUZIR ESTOQUE
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus("recusado")}
                        disabled={isUpdatingOrder || searchedOrder.status === 'recusado'}
                        className="px-8 border border-red-100 text-red-500 py-5 rounded-2xl text-[10px] font-bold tracking-[0.2em] hover:bg-red-50 transition-all disabled:opacity-50"
                      >
                        <XCircle size={18} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Histórico de Pedidos Recentes */}
            <div className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-bold tracking-[0.3em] text-gray-400">ÚLTIMOS PEDIDOS REALIZADOS</h4>
                {isLoadingHistory && <Loader2 className="animate-spin text-pink-500" size={16} />}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-50 text-[9px] font-bold text-gray-400 tracking-widest uppercase">
                      <th className="pb-4">Código</th>
                      <th className="pb-4">Cliente</th>
                      <th className="pb-4 text-center">Status</th>
                      <th className="pb-4 text-right">Valor</th>
                      <th className="pb-4 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {ordersHistory.map((order: any) => (
                      <tr key={order.id} className="group hover:bg-gray-50/50 transition-colors">
                        <td className="py-5 font-mono text-[10px] font-bold text-pink-500">{order.id}</td>
                        <td className="py-5">
                          <p className="text-xs font-bold text-gray-900">{order.customer_name}</p>
                          <p className="text-[9px] text-gray-400 font-mono italic">{order.whatsapp}</p>
                        </td>
                        <td className="py-5 text-center">
                          <span className={`text-[8px] font-bold px-3 py-1.5 rounded-full ${order.status === 'confirmado' ? 'bg-green-50 text-green-600' :
                              order.status === 'recusado' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'
                            }`}>
                            {order.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-5 text-right font-light text-xs">
                          R$ {order.total?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="py-5 text-right">
                          <button
                            onClick={() => {
                              setSearchOrderId(order.id);
                              setSearchedOrder(order);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="p-2.5 bg-gray-50 text-gray-400 rounded-full hover:bg-black hover:text-white transition-all shadow-sm group-hover:shadow-md"
                          >
                            <Eye size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {ordersHistory.length === 0 && !isLoadingHistory && (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-xs text-gray-300 tracking-widest">
                          Nenhum pedido encontrado no sistema.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div> {/* end content px-12 */}

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-green-500 text-white px-12 py-4 rounded-full shadow-2xl flex items-center gap-4 z-50 font-bold tracking-widest text-xs uppercase"
          >
            <CheckCircle size={20} /> Inventário Garoyal Sincronizado
          </motion.div>
        )}

        {confirmModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[2.5rem] p-10 shadow-2xl text-center space-y-8"
            >
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                <Trash className="text-red-500" size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-thin tracking-tight text-gray-900">VOCÊ TEM CERTEZA?</h3>
                <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase leading-relaxed px-4">
                  {confirmModal.message}
                </p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setConfirmModal(null)}
                  className="flex-1 px-8 py-4 rounded-full border border-gray-100 text-[10px] font-bold tracking-widest text-gray-400 uppercase hover:bg-gray-50 transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    confirmModal.onConfirm();
                    setConfirmModal(null);
                  }}
                  className="flex-1 px-8 py-4 rounded-full bg-red-500 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all"
                >
                  Confirmar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div> {/* end ml-64 main */ }
    </main >
  );
}
