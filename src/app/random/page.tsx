"use client";
import SingleImageData from "@/components/SingleImageData";
import { useEffect, useState } from "react";

const MAX_COUNT = 25;

const RandomImages = () => {
  const [count, setCount] = useState<number>(20);
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const invalidCount = Number.isNaN(count) || count < 1 || count > MAX_COUNT;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (invalidCount) return;
    getPictures();
  };

  const getPictures = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${process.env.NEXT_PUBLIC_NASA_API_KEY}&count=${count}`
      );
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      setPictures(Array.isArray(data) ? data : []);
    } catch {
      setPictures([]);
      setError("Couldn't load pictures from NASA. Try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPictures();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skeletonHeights = [
    "h-64",
    "h-80",
    "h-56",
    "h-72",
    "h-96",
    "h-60",
    "h-80",
    "h-64",
    "h-72",
  ];

  return (
    <main className="mx-auto min-h-screen w-[90%] max-w-7xl pb-24 pt-12">
      <header className="pb-10">
        <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl">
          Random images
        </h1>
        <p className="mt-3 max-w-xl text-white/60">
          A random pick from NASA&apos;s archive. Hover over a picture to see
          its title and date.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-end"
      >
        <div className="sm:w-56">
          <label
            htmlFor="count"
            className="mb-1.5 block text-sm text-white/60"
          >
            Number of images
          </label>
          <input
            id="count"
            type="number"
            name="count"
            min={1}
            max={MAX_COUNT}
            value={Number.isNaN(count) ? "" : count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            aria-describedby="count-hint"
            className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-white [color-scheme:dark] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          />
        </div>
        <button
          type="submit"
          disabled={invalidCount || isLoading}
          className="rounded-lg bg-nasa-red px-6 py-2.5 font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Shuffle
        </button>
        <p
          id="count-hint"
          className={`text-sm sm:ml-2 sm:pb-3 ${
            invalidCount ? "text-nasa-red" : "text-white/50"
          }`}
        >
          Choose between 1 and {MAX_COUNT} images.
        </p>
      </form>

      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="mt-10 columns-1 gap-4 motion-safe:animate-pulse sm:columns-2 lg:columns-3"
        >
          <span className="sr-only">Loading pictures</span>
          {skeletonHeights.map((height, i) => (
            <div
              key={i}
              className={`mb-4 w-full break-inside-avoid rounded-xl bg-white/5 ${height}`}
            />
          ))}
        </div>
      )}

      {!isLoading && error && <p className="mt-10 text-white/70">{error}</p>}

      {!isLoading && !error && (
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {pictures.map((picture, index) => (
            <div key={`${picture.date}-${index}`} className="mb-4 break-inside-avoid">
              <SingleImageData picture={picture} onlyImage />
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default RandomImages;
