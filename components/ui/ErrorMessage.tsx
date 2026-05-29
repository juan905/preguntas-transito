interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-lg rounded-lg border border-red-300 bg-red-50 p-6 text-center"
    >
      <p className="text-lg font-semibold text-red-800">
        Error al cargar las preguntas
      </p>
      <p className="mt-2 text-sm text-red-700">{message}</p>
    </div>
  );
}
