"use client";
import SingleImageData from "@/components/SingleImageData";
import { formatDate } from "@/lib/formatDate";
import moment from "moment";
import { useEffect, useState } from "react";

const inputClass =
  "w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-white [color-scheme:dark] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60";

const DateRangeImages = () => {
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: moment().subtract(3, "days").format("YYYY-MM-DD"),
    endDate: moment().format("YYYY-MM-DD"),
  });
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const invalidRange =
    !dateRange.startDate ||
    !dateRange.endDate ||
    dateRange.startDate > dateRange.endDate;

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange({
      ...dateRange,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (invalidRange) return;
    getPictures();
  };

  const getPictures = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${process.env.NEXT_PUBLIC_NASA_API_KEY}&start_date=${dateRange.startDate}&end_date=${dateRange.endDate}`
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

  return (
    <main className="mx-auto min-h-screen w-[90%] max-w-7xl pb-24 pt-12">
      <header className="pb-10">
        <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl">
          Browse by date
        </h1>
        <p className="mt-3 max-w-xl text-white/60">
          Pick a start and end date to see every picture NASA published in
          between.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <div>
          <label
            htmlFor="startDate"
            className="mb-1.5 block text-sm text-white/60"
          >
            From
          </label>
          <input
            id="startDate"
            type="date"
            name="startDate"
            value={dateRange.startDate}
            onChange={handleDateChange}
            max={moment().subtract(1, "day").format("YYYY-MM-DD")}
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="endDate"
            className="mb-1.5 block text-sm text-white/60"
          >
            To
          </label>
          <input
            id="endDate"
            type="date"
            name="endDate"
            value={dateRange.endDate}
            onChange={handleDateChange}
            max={moment().format("YYYY-MM-DD")}
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={invalidRange || isLoading}
          className="rounded-lg bg-nasa-red px-6 py-2.5 font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Show images
        </button>
        {invalidRange && (
          <p className="text-sm text-nasa-red sm:col-span-3">
            The start date needs to be on or before the end date.
          </p>
        )}
      </form>

      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="mt-12 grid gap-8 motion-safe:animate-pulse lg:grid-cols-12 lg:gap-12"
        >
          <span className="sr-only">Loading pictures</span>
          <div className="aspect-[4/3] rounded-2xl bg-white/5 lg:col-span-7" />
          <div className="space-y-4 lg:col-span-5">
            <div className="h-12 w-3/4 rounded-lg bg-white/5" />
            <div className="h-4 w-full rounded bg-white/5" />
            <div className="h-4 w-full rounded bg-white/5" />
            <div className="h-4 w-5/6 rounded bg-white/5" />
            <div className="h-4 w-2/3 rounded bg-white/5" />
          </div>
        </div>
      )}

      {!isLoading && error && (
        <p className="mt-12 text-white/70">{error}</p>
      )}

      {!isLoading && !error && (
        <>
          <p className="mt-10 text-sm text-white/50">
            {pictures.length === 0
              ? "No pictures found for these dates."
              : `${pictures.length} ${
                  pictures.length === 1 ? "picture" : "pictures"
                } from ${formatDate(dateRange.startDate, "short")} to ${formatDate(
                  dateRange.endDate,
                  "short"
                )}`}
          </p>
          <div className="mt-6 border-t border-white/10">
            {pictures.map((picture) => (
              <section
                key={picture.date}
                className="border-b border-white/10 py-12 last:border-b-0"
              >
                <p className="mb-6 text-sm text-white/60">
                  {formatDate(picture.date)}
                </p>
                <SingleImageData picture={picture} />
              </section>
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default DateRangeImages;
