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
  // Determine aspect ratio based on span class
  const getAspectRatio = (span: string) => {
    if (span.includes('row-span-2')) return 'aspect-[2/3]'; // Tall portrait
    if (span.includes('col-span-2') && !span.includes('row-span-2')) return 'aspect-[2/1]'; // Wide landscape
    if (span.includes('col-span-2') && span.includes('row-span-2')) return 'aspect-[4/3]'; // Large square-ish
    return 'aspect-square'; // Default square
  };

  return (
    <section id="portfolio" className="py-4 sm:py-6 md:py-8 bg-[#0a0a0a] w-full">
      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-w-[1600px] mx-auto w-full" style={{ gridAutoFlow: 'row dense' }}>
          {data.map((img) => (
            <div
              key={img.id}
              className={`group cursor-pointer relative overflow-hidden rounded-lg ${getAspectRatio(img.span)} ${img.span}`}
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
