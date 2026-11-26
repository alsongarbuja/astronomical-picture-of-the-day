import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/formatDate";

interface RecentImageProps {
  picture: Picture;
}

const RecentImage = ({ picture }: RecentImageProps) => {
  const src = picture?.hdurl || picture?.url || picture?.thumbnail_url;

  return (
    <article className="group">
      <Link
        href={picture?.url}
        className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
      >
          <Image
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
            src={src}
            alt={picture?.title}
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
      </Link>
      <h3 className="mt-3 line-clamp-1 text-base font-medium">
        {picture?.title}
      </h3>
      <p className="mt-0.5 text-sm text-white/50">
        {formatDate(picture?.date, "short")}
      </p>
    </article>
  );
};

export default RecentImage;