import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";

const ABOUT_HIGHLIGHTS = [
  {
    title: "100% Authentic",
    description:
      "Original products sourced from authorized channels with verifiable scratch QR codes.",
    icon: ShieldCheck,
    featured: false,
  },
  {
    title: "Same-Day Support",
    description:
      "Quick replies on WhatsApp & 30-60 mins express courier dispatch across all Ahmedabad pin codes.",
    icon: Zap,
    featured: false,
  },
  {
    title: "Curated Range",
    description:
      "Best-selling devices & rich imported flavors, always in stock and ready to ship in Ahmedabad.",
    icon: CheckCircle2,
    featured: true,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#F3ECDE]/65 border-b border-[#E5DCCB] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] font-bold tracking-wider uppercase text-[#442d84]">
              About Us
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E1633] leading-tight">
              Vape Shop Ahmedabad – Premium Vapes,{" "}
              <span className="text-[#442d84]">Pods &amp; E-Liquids</span>
            </h2>

            <div className="space-y-3.5 text-sm text-[#5C5470] leading-relaxed">
              <p>
                Welcome to <strong className="text-[#1E1633]">Vape Shop Ahmedabad</strong>, a
                premier destination for adult customers looking for a curated
                range of vape products, disposable vapes, pod systems, and
                e-liquids in Ahmedabad. We focus on providing genuine products,
                clear product information, verified scannable authentication,
                and responsive customer support.
              </p>
              <p>
                Our collection includes products from popular international
                brands such as <strong className="text-[#1E1633]">Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty Bolt, iGET, and Pod Salt</strong>.
                Whether you&apos;re searching for disposable vapes in Ahmedabad,
                refillable vape pods, premium nicotine salts, or replacement
                coils, our range is designed to make product discovery simple
                and convenient.
              </p>
              <p>
                We serve customers across Ahmedabad — including{" "}
                <strong className="text-[#1E1633]">
                  SG Highway, Satellite, Prahlad Nagar, Bodakdev, Vastrapur,
                  Sindhu Bhavan Road, Navrangpura, CG Road, Bopal, and Maninagar
                </strong>{" "}
                — with fast same-day local delivery support (within 30-60 mins)
                and responsive assistance. Product authenticity, secure discreet
                packaging, and customer service are central to our approach.
              </p>
              <p>
                Explore our collection and discover a convenient, reliable
                online destination for authentic vape products in Ahmedabad.
              </p>
            </div>
          </div>

          {/* Right Highlight Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            {ABOUT_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl p-5 flex items-start gap-4 transition-all ${
                    item.featured
                      ? "bg-[#FFFDF9] border-2 border-[#442d84] shadow-sm"
                      : "bg-[#FFFDF9] border border-[#E5DCCB] shadow-xs"
                  }`}
                >
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                      item.featured
                        ? "bg-[#442d84] text-[#FAF6EE]"
                        : "bg-[#EEE9FA] text-[#442d84]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-[#1E1633]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C5470] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
