"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

interface CampaignImageGalleryProps {
  images: string[];
  maxImages?: number;
  className?: string;
}

export default function CampaignImageGallery({
  images,
  maxImages = 12,
  className,
}: CampaignImageGalleryProps) {
  const [modalImage, setModalImage] = useState<string | null>(null);
  const displayImages = images.slice(0, maxImages);

  // Define span patterns for bento grid effect - matching reference layout
  const getSpanClass = (index: number) => {
    // Pattern based on reference: some images span 2 cols, some span 2 rows
    if (index === 1) return "md:col-span-2 md:row-span-2"; // Large center image (like portrait)
    if (index === 4) return "md:col-span-2"; // Wide image
    if (index === 8) return "md:col-span-2"; // Wide image
    return "col-span-1 row-span-1";
  };

  const openModal = (src: string) => setModalImage(src);
  const closeModal = () => setModalImage(null);

  return (
    <>
      <section className={cn("py-16 bg-[#0f172a]", className)}>
        <div className="w-full flex justify-center">
          <div className="w-full max-w-6xl px-4 md:px-8">
            <h2
              className="text-3xl md:text-4xl font-bold text-center text-white mb-10 uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}
            >
              My Work
            </h2>

            {/* Centered Grid Container */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-2 md:gap-3">
              {displayImages.map((image, index) => (
                <div
                  key={index}
                  className={cn(
                    "group cursor-pointer relative overflow-hidden rounded-lg",
                    getSpanClass(index)
                  )}
                  onClick={() => openModal(image)}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={image}
                      alt={`Gallery Image ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
                      Image {String(index + 1).padStart(2, '0')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black/90 flex justify-center items-center z-[60]"
          onClick={closeModal}
        >
          <div className="relative max-w-[90vw] max-h-[90vh]">
            <Image
              src={modalImage}
              alt="Enlarged view"
              width={1920}
              height={1080}
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <button
            className="absolute top-5 right-5 text-white text-5xl font-bold hover:text-gray-300 transition-colors"
            onClick={closeModal}
          >
            &times;
          </button>
        </div>
      )}
    </>
  );
}






