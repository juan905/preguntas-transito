'use client';

import { useState } from 'react';
import Image from 'next/image';

interface QuestionImageProps {
  src: string;
  alt: string;
  questionId: string;
}

export function QuestionImage({ src, alt, questionId }: QuestionImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex h-48 w-full items-center justify-center rounded-lg bg-zinc-200 sm:h-64">
        <p className="text-sm text-zinc-500">Imagen no disponible</p>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-lg sm:h-64">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 800px"
        className="object-cover"
        preload={questionId === 'q01'}
        onError={() => setError(true)}
      />
    </div>
  );
}
