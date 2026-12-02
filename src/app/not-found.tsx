import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <p
        className="uppercase"
        style={{
          fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
          fontWeight: 900,
          fontSize: "clamp(96px, 22vw, 280px)",
          lineHeight: 0.85,
          color: "rgb(14, 22, 35)",
        }}
      >
        404
      </p>
      <h1 className="mt-6 text-xl" style={{ color: "rgb(14, 22, 35)" }}>
        There is no page at this address.
      </h1>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[rgb(14,22,35)] px-7 text-white"
      >
        Go to the home page
      </Link>
    </main>
  );
}
