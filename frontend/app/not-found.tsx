import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1E1633]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full rounded-3xl bg-[#FFFDF9] border border-[#E5DCCB] p-8 text-center space-y-4 shadow-sm">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#442d84]">
            404 • Page Not Found
          </p>
          <h1 className="text-2xl font-black text-[#1E1633]">
            Oops! Page Nahi Mila
          </h1>
          <p className="text-sm text-[#5C5470]">
            Ye link move ho gaya hai ya exist nahi karta. Neeche diye gaye links
            se home, products, ya Ahmedabad locations par jaayein.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="rounded-xl bg-[#442d84] hover:bg-[#36226b] text-[#FAF6EE] font-bold px-5 py-2.5 text-xs"
            >
              Go to Home
            </Link>
            <Link
              href="/locations"
              className="rounded-xl bg-[#FAF6EE] border border-[#E5DCCB] text-[#1E1633] font-semibold px-5 py-2.5 text-xs"
            >
              View Locations
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
