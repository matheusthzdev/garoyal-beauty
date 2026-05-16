"use client";
import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { motion } from "framer-motion";
import { X, Check, Minus, Plus } from "lucide-react";

interface ImageCropperProps {
  image: string;
  aspect: number;
  onCropComplete: (croppedBlob: Blob) => void;
  onCancel: () => void;
}

const getCroppedImg = async (imageSrc: string, crop: any): Promise<Blob> => {
  const image = new Image();
  image.src = imageSrc;
  await new Promise((resolve) => (image.onload = resolve));

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) throw new Error("No 2d context");

  // Set canvas size to the cropped dimensions
  canvas.width = crop.width;
  canvas.height = crop.height;

  ctx.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    crop.width,
    crop.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) reject(new Error("Canvas is empty"));
      else resolve(blob);
    }, "image/jpeg", 0.95);
  });
};

export default function ImageCropper({ image, aspect, onCropComplete, onCancel }: ImageCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropChange = (crop: any) => setCrop(crop);
  const onZoomChange = (zoom: any) => setZoom(zoom);

  const _onCropComplete = useCallback((_: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleConfirm = async () => {
    try {
      const blob = await getCroppedImg(image, croppedAreaPixels);
      onCropComplete(blob);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-8 backdrop-blur-xl">
      <div className="relative w-full max-w-5xl aspect-[16/9] bg-[#111] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          onCropChange={onCropChange}
          onZoomChange={onZoomChange}
          onCropComplete={_onCropComplete}
          showGrid={false}
          style={{
            containerStyle: { background: "#111" },
            cropAreaStyle: { border: "2px solid #EC4899" }
          }}
        />
        
        {/* Controls Overlay */}
        <div className="absolute top-8 left-8 flex items-center gap-4 z-50">
           <button 
             onClick={onCancel}
             className="bg-white/10 hover:bg-white/20 text-white p-4 rounded-full backdrop-blur-md transition-all active:scale-95"
           >
              <X size={20} />
           </button>
           <h3 className="text-white text-xs font-bold tracking-[0.3em] uppercase">Arraste a imagem para ajustar</h3>
        </div>

        {/* Zoom Controls Overlay */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-50 bg-black/40 p-4 rounded-full backdrop-blur-md border border-white/10">
           <button onClick={() => setZoom(z => Math.min(3, z + 0.1))} className="text-white hover:text-pink-400 transition-colors"><Plus size={20} /></button>
           <div className="w-1 h-32 bg-white/10 rounded-full relative overflow-hidden">
             <motion.div 
               className="absolute bottom-0 left-0 w-full bg-pink-500"
               style={{ height: `${((zoom - 1) / 2) * 100}%` }}
               layout
             />
           </div>
           <button onClick={() => setZoom(z => Math.max(1, z - 0.1))} className="text-white hover:text-pink-400 transition-colors"><Minus size={20} /></button>
        </div>

        {/* Action Button */}
        <div className="absolute bottom-8 right-8 z-50">
          <button 
            onClick={handleConfirm}
            className="group flex items-center gap-4 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white pl-8 pr-4 py-4 rounded-full shadow-2xl transition-all scale-100 hover:scale-110 active:scale-95"
          >
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Confirmar Ajuste</span>
            <div className="bg-white/20 rounded-full p-2 group-hover:bg-white/40 transition-colors">
              <Check size={20} />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
