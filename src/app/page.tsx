import Link from "next/link";
import { getRecentPictures } from "@/lib/controller";
import { formatDate } from "@/lib/formatDate";
import SingleImageData from "@/components/SingleImageData";
import RecentImage from "@/components/RecentImage";

export default async function Home() {
  const recentPictures = await getRecentPictures(4);
  const today = recentPictures[0];

  return (
    <main className="mx-auto grid w-[90%] max-w-7xl grid-cols-3 pb-24">
      <section className="col-span-3 flex flex-col gap-2 pb-10 pt-12 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl">
          Picture of the day
        </h1>
        <p className="text-white/60">{formatDate(today?.date)}</p>
      </section>

      <SingleImageData picture={today} />

      <section className="col-span-3 mt-20 flex items-end justify-between gap-4 border-t border-white/10 pb-8 pt-10">
        <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
          Recent images
        </h2>
        <Link
          href="/daterange"
          className="text-sm text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
        >
          Browse by date
        </Link>
      </section>

      <section className="col-span-3 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        {recentPictures.map((picture) => (
          <RecentImage key={picture.date} picture={picture} />
        ))}
      </section>
    </main>
  );
}
