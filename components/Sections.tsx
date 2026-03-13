import Image from "next/image";

export function AnnouncementBar() {
  return (
    <div className="sticky top-0 z-50 bg-neutral-900 text-xs text-neutral-100">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center sm:px-6 md:px-8">
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-200">
          Limited Inventory
        </span>
        <p className="font-medium">
          Bundle &amp; Save — Most customers buy 3+ headbands.
        </p>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="bg-gradient-to-b from-brand-blushSoft/60 via-[var(--color-page-bg)] to-[var(--color-page-bg)]"
    >
      <div className="section-container pt-10 pb-14 md:flex-row md:items-center md:gap-12 md:pt-14">
        <div className="flex flex-1 flex-col gap-6">
          <div className="pill-soft w-fit">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-ink" />
            <span>Because hair shouldn&apos;t slow you down</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
            Fix your hair in{" "}
            <span className="underline decoration-brand-blush decoration-[0.3em] underline-offset-[0.45em]">
              5 seconds
            </span>
            .
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-neutral-700 sm:text-base">
            Lazy Hair Day headbands make busy mornings easier. Soft, secure, and
            effortlessly cute for school drop-off, teacher life, gym days, Zoom
            calls, and everything in between.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#shop" className="btn-primary w-full sm:w-auto">
              Shop Headbands
            </a>
            <a href="#bundles" className="btn-secondary w-full sm:w-auto">
              View Bundles
            </a>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-neutral-600">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span>Over 1,200 &ldquo;lazy hair days&rdquo; saved</span>
            </div>
            <span className="hidden h-1 w-1 rounded-full bg-neutral-400 sm:inline-block" />
            <span className="flex items-center gap-1">
              <span className="text-xs font-semibold">4.8</span>
              <span className="text-amber-500">★★★★★</span>
              <span className="text-neutral-500">average rating</span>
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-1 justify-center md:mt-0">
          <div className="relative w-full max-w-md">
            <div className="card-surface relative overflow-hidden pb-6 pt-6">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-blush/60 blur-3xl" />
              <div className="relative flex gap-4">
                <div className="relative h-56 flex-1 overflow-hidden rounded-2xl bg-gradient-to-tr from-brand-blush via-brand-sand to-white shadow-soft">
                  <div className="absolute inset-4 rounded-[1.2rem] border border-white/70 bg-white/10 backdrop-blur" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/80">
                      Everyday Headbands
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Throw it on. Look put together.
                    </p>
                  </div>
                  {/* Replace this with a real lifestyle product image */}
                  <Image
                    src="/images/hero-headband-placeholder.jpg"
                    alt="Woman wearing a soft neutral Lazy Hair Day headband"
                    fill
                    className="object-cover opacity-80"
                  />
                </div>
                <div className="flex w-28 flex-col justify-between rounded-2xl bg-white/90 p-3 text-xs shadow-soft ring-1 ring-black/5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                      Perfect for
                    </p>
                    <ul className="mt-2 space-y-1 text-[11px] text-neutral-700">
                      <li>Moms on the go</li>
                      <li>Teacher mornings</li>
                      <li>Gym &amp; yoga</li>
                      <li>Travel days</li>
                    </ul>
                  </div>
                  <div className="mt-3 rounded-xl bg-brand-blushSoft/80 p-2 text-[11px] text-neutral-800">
                    &ldquo;I get ready in under 3 minutes now.&rdquo;
                    <span className="mt-1 block text-[10px] text-neutral-500">
                      — Emily, 2 kids, 5 a.m. alarms
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    title: "Quick & easy",
    description: "Slide on in seconds—no styling skills required.",
  },
  {
    title: "All-day comfort",
    description: "Soft, stretchy band that stays put without headaches.",
  },
  {
    title: "Everyday style",
    description: "Neutrals that work for school runs, meetings, and workouts.",
  },
  {
    title: "Busy-day proof",
    description: "Perfect for rushed mornings, gym bags, and carry-ons.",
  },
];

export function BenefitsSection() {
  return (
    <section aria-labelledby="benefits-heading">
      <div className="section-container">
        <div className="max-w-xl space-y-2">
          <p className="section-eyebrow">Why women love Lazy Hair Day</p>
          <h2 id="benefits-heading" className="section-title">
            Effortless hair, without sacrificing comfort.
          </h2>
          <p className="text-sm text-neutral-700 sm:text-base">
            Designed for real life—early alarms, long days, and everything on
            your calendar. No slipping, squeezing, or constant adjusting.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title} className="card-surface">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-blushSoft text-sm font-semibold text-neutral-700">
                {benefit.title.split(" ")[0]}
              </div>
              <h3 className="text-sm font-semibold text-neutral-900">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PRODUCTS = [
  {
    name: "Classic Black Headband",
    description: "Your go-to &ldquo;pull it together&rdquo; piece for any outfit.",
    price: "$12.99",
    badge: "Best Seller",
    tone: "neutral-900",
  },
  {
    name: "Neutral Sand Headband",
    description: "Soft beige that flatters every hair color and skin tone.",
    price: "$12.99",
    badge: "Everyday Favorite",
    tone: "amber-900",
  },
  {
    name: "Soft Blush Headband",
    description: "A hint of blush for school drop-off, brunch, and beyond.",
    price: "$12.99",
    badge: "New",
    tone: "rose-900",
  },
  {
    name: "Everyday Gray Headband",
    description: "Effortless cool for workouts, errands, and travel days.",
    price: "$12.99",
    badge: "Gym Approved",
    tone: "slate-900",
  },
];

export function ProductsSection() {
  return (
    <section id="shop" aria-labelledby="products-heading">
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="section-eyebrow">Shop headbands</p>
            <h2 id="products-heading" className="section-title">
              Neutrals you&apos;ll actually reach for.
            </h2>
            <p className="text-sm text-neutral-700 sm:text-base">
              Choose your everyday shades or stock up with a bundle. All styles
              are soft, stretchy, and designed to stay in place.
            </p>
          </div>
          <p className="text-xs text-neutral-500">
            Placeholder pricing &amp; buttons — swap with your Stripe links
            later.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(15,23,42,0.18)]"
            >
              <div className="relative h-48 overflow-hidden bg-neutral-100">
                {/* Replace with your actual product image */}
                <Image
                  src="/images/products/headband-placeholder.jpg"
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex gap-2">
                  {product.badge && <span className="badge-pill">{product.badge}</span>}
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600">
                    {product.description}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <p className="text-sm font-semibold text-neutral-900">
                    {product.price}
                    <span className="ml-1 text-[11px] font-normal text-neutral-500">
                      USD
                    </span>
                  </p>
                  <a
                    href="#"
                    className="btn-primary h-9 rounded-full px-4 text-xs"
                  >
                    Buy Now
                  </a>
                </div>
                <p className="text-[11px] text-neutral-500">
                  Ships in 3–5 business days. Free returns within 30 days.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const BUNDLES = [
  {
    label: "Try One",
    count: "1 headband",
    price: "$12.99",
    highlight: "Great for first-timers",
    savings: "",
    ctaHref: "#",
  },
  {
    label: "Most Popular",
    count: "3 headbands",
    price: "$24.99",
    highlight: "Mix & match your neutrals",
    savings: "Save 35% vs. single",
    ctaHref: "#",
    featured: true,
  },
  {
    label: "Best Value",
    count: "5 headbands",
    price: "$34.99",
    highlight: "One for every kind of lazy hair day",
    savings: "Save 45% vs. single",
    ctaHref: "#",
  },
];

export function BundlesSection() {
  return (
    <section
      id="bundles"
      aria-labelledby="bundles-heading"
      className="bg-brand-blushSoft/60"
    >
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="section-eyebrow">Bundle &amp; save</p>
            <h2 id="bundles-heading" className="section-title">
              Stock up for every kind of lazy hair day.
            </h2>
            <p className="text-sm text-neutral-700 sm:text-base">
              Most customers grab at least three—keep one in your gym bag,
              one by the door, and one in your carry-on.
            </p>
          </div>
          <p className="max-w-xs text-xs text-neutral-600">
            Use these buttons as{" "}
            <span className="font-semibold">Stripe Payment Link</span> or
            Checkout placeholders. Swap the{" "}
            <span className="font-mono text-[11px]">ctaHref</span> values in
            code with your live Stripe URLs.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {BUNDLES.map((bundle) => (
            <article
              key={bundle.label}
              className={`relative flex flex-col rounded-2xl border bg-white/80 p-5 shadow-card ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,23,42,0.2)] ${
                bundle.featured
                  ? "border-brand-ink bg-neutral-900 text-neutral-50"
                  : "border-transparent"
              }`}
            >
              {bundle.featured && (
                <div className="absolute -top-3 left-5">
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-900">
                    Most popular
                  </span>
                </div>
              )}
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">{bundle.label}</h3>
                <p className="text-sm font-semibold">{bundle.price}</p>
              </div>
              <p className="mt-1 text-xs text-neutral-600/90">
                {bundle.count}
              </p>
              <p className="mt-2 text-sm">
                {bundle.highlight}
              </p>
              {bundle.savings && (
                <p
                  className={`mt-2 text-xs font-semibold ${
                    bundle.featured ? "text-brand-blushSoft" : "text-emerald-700"
                  }`}
                >
                  {bundle.savings}
                </p>
              )}
              <div className="mt-4">
                <a
                  href={bundle.ctaHref}
                  className={`btn-primary w-full justify-center text-xs ${
                    bundle.featured
                      ? "bg-white text-neutral-900 hover:bg-neutral-100"
                      : ""
                  }`}
                >
                  Select Bundle
                </a>
              </div>
              <p
                className={`mt-2 text-[11px] ${
                  bundle.featured
                    ? "text-neutral-300"
                    : "text-neutral-500"
                }`}
              >
                Placeholder checkout. Connect to Stripe in minutes.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PERFECT_FOR = [
  {
    label: "Moms",
    description: "Hands full, hair handled. Survive daycare drops and bedtime.",
  },
  {
    label: "Teachers",
    description: "Look put together through morning chaos and afternoon pickup.",
  },
  {
    label: "Gym days",
    description: "Sweat it out without your hair falling in your face.",
  },
  {
    label: "Travel",
    description: "Instantly fix airplane hair and long-drive frizz.",
  },
  {
    label: "Lazy hair days",
    description: "Greasy roots? Toss on a headband and go.",
  },
];

export function PerfectForSection() {
  return (
    <section aria-labelledby="perfect-for-heading">
      <div className="section-container">
        <div className="max-w-xl space-y-2">
          <p className="section-eyebrow">Perfect for</p>
          <h2 id="perfect-for-heading" className="section-title">
            Made for real life, not perfect hair days.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {PERFECT_FOR.map((item) => (
            <div
              key={item.label}
              className="group flex flex-col justify-between rounded-2xl bg-white/90 p-4 shadow-card ring-1 ring-black/5 transition hover:-translate-y-1 hover:bg-white"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  {item.label}
                </p>
                <p className="mt-2 text-sm text-neutral-700">
                  {item.description}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-neutral-500">
                <span className="h-1 w-1 rounded-full bg-neutral-400" />
                <span>
                  Toss in a bag, throw on, and you&apos;re out the door.
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    quote:
      "My mornings with two kids used to be chaos. Now I throw on a headband and feel pulled together in under 10 seconds.",
    name: "Megan",
    role: "Mom of 2 & middle school teacher",
  },
  {
    quote:
      "I usually rip headbands off halfway through the day. These are the first ones I forget I’m wearing.",
    name: "Jordan",
    role: "Nurse & weekend spin instructor",
  },
  {
    quote:
      "Perfect for workouts and travel days. They stay put on the treadmill and still look cute for coffee after.",
    name: "Alana",
    role: "Frequent traveler & gym regular",
  },
];

export function TestimonialsSection() {
  return (
    <section id="reviews" aria-labelledby="testimonials-heading">
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="section-eyebrow">Real women, real lazy hair days</p>
            <h2 id="testimonials-heading" className="section-title">
              &ldquo;I stopped stressing about my hair on busy mornings.&rdquo;
            </h2>
          </div>
          <div className="text-xs text-neutral-500">
            <p>4.8 average rating from early customers.</p>
            <p>Short, honest reviews—not bots.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl bg-white/90 p-5 shadow-card ring-1 ring-black/5"
            >
              <blockquote className="text-sm text-neutral-700">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-neutral-600">
                <p className="font-semibold text-neutral-900">{t.name}</p>
                <p>{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "Are these one size fits most?",
    a: "Yes. Our headbands are designed with a soft, stretchy band that comfortably fits most adult head sizes without digging in.",
  },
  {
    q: "Are they comfortable for all-day wear?",
    a: "Absolutely. We tested our bands for full work days, school days, and travel days to make sure they stay put without causing headaches.",
  },
  {
    q: "How long does shipping take?",
    a: "Most orders ship within 2–3 business days and arrive in 3–7 business days within the U.S. You’ll receive tracking as soon as your order ships.",
  },
  {
    q: "Can I buy bundles?",
    a: "Yes. Our bundle section lets you save when you buy 3 or 5 headbands at once. It’s the best value for busy weeks.",
  },
  {
    q: "Are these good for workouts?",
    a: "Yes. They’re designed to stay in place through walks, strength training, yoga, and most cardio workouts.",
  },
  {
    q: "How do I care for them?",
    a: "For best results, hand wash in cold water and lay flat to dry. Avoid high heat to keep the fabric soft and stretchy.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading">
      <div className="section-container">
        <div className="max-w-xl space-y-2">
          <p className="section-eyebrow">Questions, meet answers</p>
          <h2 id="faq-heading" className="section-title">
            Everything you need to know before your first lazy hair day.
          </h2>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl bg-white/90 p-4 shadow-card ring-1 ring-black/5 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                <span className="text-sm font-semibold text-neutral-900">
                  {item.q}
                </span>
                <span className="mt-0.5 text-xs text-neutral-500">
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm text-neutral-700">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <section aria-label="Trust and guarantees">
      <div className="section-container py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl bg-white/90 p-4 shadow-card ring-1 ring-black/5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-xs font-semibold text-emerald-700">
              ✓
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-900">
                Secure checkout
              </p>
              <p className="text-[11px] text-neutral-600">
                Powered by Stripe for safe, encrypted payments.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white/90 p-4 shadow-card ring-1 ring-black/5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blushSoft text-xs font-semibold text-neutral-800">
              ☁
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-900">
                Lightweight &amp; comfortable
              </p>
              <p className="text-[11px] text-neutral-600">
                Made to wear from first coffee to last carpool.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white/90 p-4 shadow-card ring-1 ring-black/5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">
              ⇣
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-900">
                Fast shipping
              </p>
              <p className="text-[11px] text-neutral-600">
                Ships quickly from the U.S. with tracked delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTASection() {
  return (
    <section aria-labelledby="final-cta-heading" className="pb-16 pt-4">
      <div className="section-container">
        <div className="card-surface mx-auto max-w-3xl text-center">
          <p className="section-eyebrow mb-2">Ready in 5 seconds</p>
          <h2
            id="final-cta-heading"
            className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Make &ldquo;lazy hair day&rdquo; your easiest day.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-700 sm:text-base">
            Skip the stressful mirror time. Toss on a Lazy Hair Day headband
            and feel put together for school runs, meetings, workouts, and
            everything in between.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-center">
            <a href="#shop" className="btn-primary w-full sm:w-auto">
              Shop Headbands Now
            </a>
          </div>
          <p className="mt-3 text-[11px] text-neutral-500">
            Placeholder checkout — connect your Stripe links before launch.
          </p>
        </div>
      </div>
    </section>
  );
}

