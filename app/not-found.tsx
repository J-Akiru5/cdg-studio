import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow-row micro text-accent">404 / Not found</p>
      <h1 className="h1 mt-6 max-w-4xl">
        A line that
        <br />
        leads <em>nowhere.</em>
      </h1>
      <p className="lead mt-7">
        The page you were looking for is not on the drawing set. Return to the
        start and continue from there.
      </p>
      <div className="mt-9">
        <Link href="/" className="btn">
          <span>Back to home</span>
          <ArrowUpRight className="arrow h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
