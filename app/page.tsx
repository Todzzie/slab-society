"use client";

import { useState } from "react";

type NavKey = "home" | "vault" | "drops" | "mystery" | "sell" | "contact";

const navItems: { key: NavKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "vault", label: "Vault" },
  { key: "drops", label: "Drops" },
  { key: "mystery", label: "Mystery" },
  { key: "sell", label: "Sell" },
  { key: "contact", label: "Contact" },
];

const featured = [
  {
    title: "Mew ex Collector Case",
    category: "Signature Release",
    price: "$489",
  },
  {
    title: "151 Sealed Bundle",
    category: "Pokémon Sealed",
    price: "$249",
  },
  {
    title: "Midnight Vault Entry",
    category: "Mystery Drop",
    price: "$79",
  },
];

const vault = [
  { title: "Japanese Promo Pair", price: "$220" },
  { title: "Elite Trainer Box Set", price: "$199" },
  { title: "151 Booster Pair", price: "$179" },
  { title: "Mystery Vault Box", price: "$299" },
  { title: "Collector Storage Kit", price: "$129" },
  { title: "Limited Binder Set", price: "$159" },
];

function Header({
  page,
  setPage,
  open,
  setOpen,
}: {
  page: NavKey;
  setPage: (page: NavKey) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  return (
    <header className="border-b border-[#FF2800] bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <button onClick={() => setPage("home")} className="text-left">
          <div className="text-[10px] tracking-[0.5em] text-neutral-400">
            POKÉMON COLLECTOR HOUSE
          </div>
          <div className="text-2xl font-serif font-semibold text-white">
            Slab Society
          </div>
        </button>

        <nav className="hidden gap-10 text-sm text-neutral-400 md:flex">
          {navItems.map((n) => (
            <button
              key={n.key}
              onClick={() => setPage(n.key)}
              className={`transition hover:text-white ${
                page === n.key ? "text-white" : ""
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#FF2800] md:hidden">
          <div className="flex flex-col px-6 py-4">
            {navItems.map((n) => (
              <button
                key={n.key}
                onClick={() => {
                  setPage(n.key);
                  setOpen(false);
                }}
                className="py-3 text-left text-neutral-400 hover:text-white"
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero({ setPage }: { setPage: (page: NavKey) => void }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <div className="text-sm tracking-[0.4em] text-neutral-400">
            PREMIUM COLLECTOR PLATFORM
          </div>

          <h1 className="mt-6 font-serif text-6xl font-semibold leading-[1.02] text-white md:text-7xl">
            A luxury space
            <br />
            for Pokémon
            <br />
            collectors.
          </h1>

          <p className="mt-8 max-w-xl leading-8 text-neutral-400">
            Slab Society blends curated sealed product, collector-grade items,
            and mystery style drops into a clean editorial storefront designed
            for people who actually care about the hobby.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button
              onClick={() => setPage("vault")}
              className="rounded-full border border-[#FF2800] bg-[#FF2800] px-8 py-3 text-white transition hover:bg-[#d61f00]"
            >
              Explore Vault
            </button>

            <button
              onClick={() => setPage("drops")}
              className="rounded-full border border-[#FF2800] px-8 py-3 text-white transition hover:bg-[#FF2800]/10"
            >
              Live Drops
            </button>
          </div>
        </div>

        <div className="relative flex h-[520px] items-center justify-center overflow-hidden rounded-[36px] border border-[#FF2800] bg-[radial-gradient(circle_at_30%_30%,#2a2a2d,#0f0f10)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_58%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.08),transparent)]" />
          <div className="h-[320px] w-[220px] rotate-[-6deg] rounded-xl border border-white/20 bg-gradient-to-b from-neutral-700 to-neutral-900 shadow-2xl" />
          <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-[#FF2800] to-transparent opacity-80" />

          <div className="absolute inset-x-0 bottom-0 p-10">
            <div className="text-xs tracking-[0.35em] text-neutral-400">
              PRODUCT SPOTLIGHT
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-white md:text-5xl">
              Mew ex Collector Case
            </h2>
            <p className="mt-4 max-w-md leading-7 text-neutral-300">
              A premium-feel hero product that keeps the brand elevated while
              staying believable for an early-stage launch.
            </p>
            <div className="mt-6 flex items-center gap-6">
              <div className="text-2xl text-white">$489</div>
              <button className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-white">
                View item ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-16 flex items-end justify-between gap-8">
        <div>
          <div className="text-sm tracking-[0.4em] text-neutral-400">
            CURATED FEATURES
          </div>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-white md:text-5xl">
            This week’s highlights
          </h2>
        </div>
        <div className="hidden max-w-md text-sm leading-7 text-neutral-400 md:block">
          Fewer, better-presented products will make the brand feel more
          expensive than a huge crowded catalogue ever will.
        </div>
      </div>

      <div className="space-y-10">
        {featured.map((p, index) => (
          <div
            key={p.title}
            className={`grid gap-8 rounded-[32px] border border-[#FF2800] bg-neutral-900/30 p-8 backdrop-blur-sm transition hover:bg-neutral-900/50 md:grid-cols-[1.2fr_0.8fr] ${
              index % 2 === 1 ? "md:grid-cols-[0.8fr_1.2fr]" : ""
            }`}
          >
            <div
              className={`flex min-h-[280px] items-end rounded-[28px] border border-[#FF2800] bg-[radial-gradient(circle_at_35%_35%,#2a2a2d,#111214)] p-8 ${
                index % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              <div>
                <div className="text-xs tracking-[0.3em] text-neutral-400">
                  {p.category}
                </div>
                <div className="mt-4 font-serif text-3xl font-semibold text-white md:text-4xl">
                  {p.title}
                </div>
              </div>
            </div>

            <div
              className={`flex flex-col justify-center ${
                index % 2 === 1 ? "md:order-1" : ""
              }`}
            >
              <div className="h-px w-16 bg-[#FF2800]" />
              <div className="mt-6 text-sm tracking-[0.3em] text-neutral-400">
                EDITORIAL PRODUCT SPOTLIGHT
              </div>
              <div className="mt-5 text-3xl text-white">{p.price}</div>
              <p className="mt-4 max-w-md leading-8 text-neutral-400">
                A collector-focused release presented with more restraint, more
                clarity, and more luxury-brand energy than a normal store
                listing.
              </p>
              <button className="mt-8 inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-white">
                View item ↗
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Vault() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-14 flex items-end justify-between gap-8">
        <h2 className="font-serif text-4xl font-semibold text-white md:text-5xl">
          Vault
        </h2>
        <div className="hidden text-sm text-neutral-400 md:block">
          Curated collector pieces under a smarter early-stage price ceiling.
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {vault.map((v) => (
          <div
            key={v.title}
            className="rounded-[30px] border border-[#FF2800] bg-neutral-900/30 p-8 transition hover:bg-neutral-900/50"
          >
            <div className="relative mb-8 flex h-[180px] items-center justify-center overflow-hidden rounded-[24px] border border-[#FF2800] bg-[radial-gradient(circle_at_35%_35%,#242426,#111214)]">
              <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.12),transparent)]" />
              <div className="h-[120px] w-[85px] rounded-lg border border-white/20 bg-gradient-to-b from-neutral-700 to-neutral-900 shadow-lg" />
            </div>
            <div className="font-serif text-2xl font-semibold text-white">
              {v.title}
            </div>
            <div className="mt-3 text-neutral-300">{v.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Mystery() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <div className="text-sm tracking-[0.4em] text-neutral-400">
            MYSTERY
          </div>

          <h2 className="mt-4 font-serif text-4xl font-semibold text-white md:text-5xl">
            Premium mystery releases
          </h2>

          <p className="mt-6 leading-8 text-neutral-400">
            Instead of cheap raffle mechanics, mystery drops are presented like
            curated releases. Clear tiers, clean design, and collector focused
            presentation.
          </p>
        </div>

        <div className="rounded-[32px] border border-[#FF2800] bg-neutral-900/25 p-10">
          <div className="space-y-8">
            <div>
              <div className="text-neutral-400">Tier 1</div>
              <div className="mt-2 font-serif text-2xl text-white">
                Premium collector items
              </div>
            </div>

            <div className="h-px w-full bg-[#FF2800]" />

            <div>
              <div className="text-neutral-400">Tier 2</div>
              <div className="mt-2 font-serif text-2xl text-white">
                Sealed Pokémon products
              </div>
            </div>

            <div className="h-px w-full bg-[#FF2800]" />

            <div>
              <div className="text-neutral-400">Tier 3</div>
              <div className="mt-2 font-serif text-2xl text-white">
                Guaranteed collector hits
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sell() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-4xl font-semibold text-white md:text-5xl">
            Sell inventory
          </h2>

          <p className="mt-6 leading-8 text-neutral-400">
            A cleaner environment for slabs, sealed product, and curated
            collector stock than random marketplaces.
          </p>
        </div>

        <div className="space-y-4 rounded-[32px] border border-[#FF2800] bg-neutral-900/25 p-10">
          <input
            placeholder="Name"
            className="w-full rounded-xl border border-[#FF2800] bg-black/30 px-4 py-3 text-white placeholder:text-neutral-500 outline-none"
          />

          <input
            placeholder="Email"
            className="w-full rounded-xl border border-[#FF2800] bg-black/30 px-4 py-3 text-white placeholder:text-neutral-500 outline-none"
          />

          <button className="w-full rounded-full border border-[#FF2800] bg-[#FF2800] py-3 text-white transition hover:bg-[#d61f00]">
            Apply
          </button>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-10 font-serif text-4xl font-semibold text-white md:text-5xl">
        Contact
      </h2>

      <div className="space-y-4 text-neutral-400">
        <div>Support — support@slabsociety.com</div>
        <div>Seller enquiries — sellers@slabsociety.com</div>
        <div>Vault desk — vault@slabsociety.com</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-20 border-t border-[#FF2800]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-neutral-500">
          © Slab Society — Pokémon collector platform
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  const [page, setPage] = useState<NavKey>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "vault":
        return <Vault />;
      case "drops":
        return <Featured />;
      case "mystery":
        return <Mystery />;
      case "sell":
        return <Sell />;
      case "contact":
        return <Contact />;
      default:
        return (
          <>
            <Hero setPage={setPage} />
            <Featured />
            <Mystery />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#0b0b0c_0%,#121214_40%,#161618_70%,#0b0b0c_100%)] text-white">
      <Header
        page={page}
        setPage={setPage}
        open={mobileOpen}
        setOpen={setMobileOpen}
      />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}