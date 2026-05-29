import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        Quiz Infracciones de Tránsito Colombia
      </h1>

      <p className="mt-4 text-base leading-relaxed text-zinc-600">
        Pon a prueba tus conocimientos sobre el Código Nacional de Tránsito
        colombiano (Ley 769 de 2002). Responde 28 preguntas sobre señales,
        velocidades, infracciones y sanciones.
      </p>

      <Link
        href="/quiz"
        className="mt-8 rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Comenzar quiz
      </Link>
    </main>
  );
}
