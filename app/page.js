"use client";
import { useEffect, useState } from "react";
import ClientOnly from "./ClientOnly";

export default function Home() {
  const [quote, setQuote] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      fetchQuote();
    }
  }, [mounted]);

  async function fetchQuote() {
    setLoading(true);
    try {
      const res = await fetch("/api/quote");
      const data = await res.json();
      setQuote(data);
    } catch (err) {
      console.error("Failed to fetch quote:", err);
    } finally {
      setLoading(false);
    }
  }

  if (!mounted) return <></>;

  return (
    <ClientOnly>
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-6">
      <div className="text-center max-w-xl">
        <h1 className="text-3xl font-bold mb-8">Quote of the Day</h1>

        {loading && <p className="text-gray-400">Loading...</p>}

        {!loading && quote && (
          <div>
            <blockquote className="text-2xl italic text-gray-100 mb-4">
              “{quote.content}”
            </blockquote>
            <p className="text-lg font-semibold text-gray-300">
              — {quote.author || "Unknown"}
            </p>
          </div>
        )}

        <button
          onClick={fetchQuote}
          className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-lg font-medium mt-8"
        >
          New Quote
        </button>
      </div>
    </main>
    </ClientOnly>
  );
}
