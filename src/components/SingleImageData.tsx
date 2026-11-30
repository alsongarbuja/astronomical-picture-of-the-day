import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/formatDate";
import { cleanExplanation } from "@/lib/sanitize";

interface ISingleImageDataProps {
  picture: Picture;
  onlyImage?: boolean;
}

const SingleImageData = ({
  picture,
  onlyImage = false,
}: ISingleImageDataProps) => {
  const src = picture?.hdurl || picture?.thumbnail_url;
  const alt = picture?.alt || picture?.title || "Astronomical picture";

  // Compact tile used in the masonry grid: natural image height,
  // title and date revealed on hover/focus (always visible on mobile).
  if (onlyImage) {
    return (
      <div className="group relative overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
        {src ? (
          <Link
            href={picture?.url}
            className="block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white/70"
          >
            <Image
              width={600}
              height={500}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              src={src}
              alt={alt}
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-12 sm:opacity-0 sm:transition-opacity sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
              <p className="line-clamp-2 text-sm font-medium">
                {picture?.title}
              </p>
              <p className="mt-0.5 text-xs text-white/60">
                {formatDate(picture?.date, "short")}
              </p>
            </div>
          </Link>
        ) : (
          <iframe
            src={picture?.url}
            title={picture?.title}
            className="aspect-video w-full"
            allowFullScreen
          />
        )}
      </div>
    );
  }

  const media = src ? (
    <Link
      href={picture?.url}
      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
    >
      <Image
        fill
        priority
        sizes="(min-width: 1024px) 58vw, 90vw"
        src={src}
        alt={alt}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none"
      />
    </Link>
  ) : (
    <iframe
      src={picture?.url}
      title={picture?.title}
      className="aspect-video w-full rounded-2xl bg-white/5 ring-1 ring-white/10"
      allowFullScreen
    />
  );

  return (
    <article className="col-span-3 grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">{media}</div>

      <div className="flex flex-col lg:col-span-5">
        <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight sm:text-5xl">
          {picture?.title}
        </h2>
        <div
          dangerouslySetInnerHTML={{ __html: cleanExplanation(picture?.explanation) }}
          className="mt-5 max-w-prose text-[15px] leading-7 text-white/65 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2"
        />
        <div className="mt-8">
          <Link
            href={picture?.hdurl || picture?.url}
            className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            Open full image
          </Link>
        </div>
      </div>
    </article>
  );
};

export default SingleImageData;