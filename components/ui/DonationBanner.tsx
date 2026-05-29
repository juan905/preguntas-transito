import Image from 'next/image';

export function DonationBanner() {
  return (
    <footer className="sticky top-full mt-auto border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-3 text-center text-xs text-zinc-500 sm:text-sm">
        <span>Apoya este proyecto — Donación voluntaria:</span>

        <span className="inline-flex items-center gap-1.5">
          <Image
            src="/images/nequi.svg"
            alt="Nequi"
            width={55}
            height={16}
            className="h-4 w-auto"
          />
          <span className="font-medium text-zinc-700">3136989463</span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <Image
            src="/images/daviplata.svg"
            alt="Daviplata"
            width={65}
            height={16}
            className="h-4 w-auto"
          />
          <span className="font-medium text-zinc-700">3136989463</span>
        </span>
      </div>
    </footer>
  );
}
