export function LoadingSpinner() {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-4 py-20">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-300 border-t-blue-600" />
      <span className="sr-only">Cargando preguntas...</span>
      <p className="text-sm text-zinc-500" aria-hidden="true">
        Cargando preguntas...
      </p>
    </div>
  );
}
