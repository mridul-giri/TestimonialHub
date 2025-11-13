import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="flex flex-col items-center justify-center gap-6 text-center
    px-4 sm:px-8 pt-10 pb-14 md:pt-20 md:pb-16"
    >
      <h1
        className="font-bold text-3xl sm:text-5xl md:text-6xl leading-tight
      max-w-3xl"
      >
        Get testimonials from your{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/80 to-white">
          customers
        </span>{" "}
        with ease
      </h1>
      <p className="text-base md:text-xl text-white/80 max-w-2xl">
        Collect, manage, and showcase praise from your happiest customers in a
        single place.
      </p>
      <Link
        className="py-3 px-10 sm:px-12 md:px-14 rounded-lg cursor-pointer
      bg-gradient-to-b from-white/60 to-gray-300 text-black text-sm sm:text-base
      font-medium shadow-md shadow-black/10 hover:from-white/80 hover:to-gray-200
      transition-colors"
        href={"/auth/register"}
      >
        Try FREE now
      </Link>
    </section>
  );
}
