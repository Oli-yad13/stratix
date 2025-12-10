"use client";

import React from 'react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  span: string;
}

interface GalleryProps {
  data: GalleryImage[];
  onImageClick: (src: string) => void;
}

export function Gallery({ data, onImageClick }: GalleryProps) {
  return (
    <section id="portfolio" className="py-12 sm:py-16 md:py-20 bg-[#0a0a0a] w-full">
      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-w-[1600px] mx-auto w-full">
          {data.map((img) => (
            <div
              key={img.id}
              className={`group cursor-pointer relative overflow-hidden rounded-lg aspect-square ${img.span}`}
              onClick={() => onImageClick(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="gallery-img w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ImageModalProps {
  src: string | null;
  onClose: () => void;
}

export function ImageModal({ src, onClose }: ImageModalProps) {
  if (!src) return null;

  return (
    <div
      id="imageModal"
      className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-[9999] opacity-100 p-4"
      onClick={onClose}
    >
      <img
        src={src}
        alt="Enlarged view"
        className="max-w-full max-h-[90vh] sm:max-w-[90vw] sm:max-h-[90vh] rounded-lg shadow-2xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        className="absolute top-4 right-4 sm:top-5 sm:right-5 text-white text-3xl sm:text-4xl font-bold hover:text-gray-300 transition-colors bg-black/50 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center"
        onClick={onClose}
        aria-label="Close modal"
      >
        &times;
      </button>
    </div>
  );
}
