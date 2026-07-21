"use client";
export default function ErrorPage({ reset }: { reset: () => void }) { return <main className="mx-auto max-w-xl p-6"><h1 className="text-xl font-bold">No pudimos cargar la aplicación</h1><button className="mt-4 rounded bg-emerald-700 px-4 py-2 text-white" onClick={reset}>Intentar nuevamente</button></main>; }
