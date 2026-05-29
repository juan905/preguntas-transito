'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ResultsScreen } from '@/components/results/ResultsScreen';

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const score = parseInt(searchParams.get('score') ?? '0', 10);
  const total = parseInt(searchParams.get('total') ?? '0', 10);

  const handleRestart = () => {
    router.push('/quiz');
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 items-center px-4">
      <ResultsScreen score={score} total={total} onRestart={handleRestart} />
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center">
          <p className="text-sm text-zinc-500">Cargando resultados...</p>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
