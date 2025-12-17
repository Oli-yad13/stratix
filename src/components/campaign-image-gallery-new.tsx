"use client";

import React, { useState, useEffect } from 'react';
import { Gallery, ImageModal } from "@/components/ui/react-tailwind-image-gallery";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  span: string;
}

interface CampaignImageGalleryNewProps {
  images: GalleryImage[];
  className?: string;
}

export default function CampaignImageGalleryNew({
  images,
  className,
}: CampaignImageGalleryNewProps) {
  const [modalImage, setModalImage] = useState<string | null>(null);

  const openModal = (src: string) => setModalImage(src);
  const closeModal = () => setModalImage(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <Gallery data={images} onImageClick={openModal} />
      <ImageModal src={modalImage} onClose={closeModal} />
    </>
  );
}







