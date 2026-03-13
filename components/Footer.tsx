export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white/95">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:justify-between md:px-8">
        <div className="max-w-sm space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
              Lazy Hair Day
            </p>
            <p className="mt-1 text-sm text-neutral-700">
              Effortless, comfortable headbands for women with full lives and
              limited mirror time.
            </p>
          </div>
          <p className="text-xs text-neutral-500">
            Contact us:{" "}
            <a
              href="mailto:hello@lazyhairday.com"
              className="font-medium text-neutral-800 underline-offset-2 hover:underline"
            >
              hello@lazyhairday.com
            </a>
          </p>
        </div>

        <div className="flex flex-1 flex-wrap gap-10 text-sm text-neutral-600 md:justify-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
              Quick links
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#shop" className="hover:text-neutral-900">
                  Shop headbands
                </a>
              </li>
              <li>
                <a href="#bundles" className="hover:text-neutral-900">
                  Bundles
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-neutral-900">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
              Follow
            </p>
            <div className="flex gap-3 text-xs text-neutral-600">
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white shadow-sm hover:border-neutral-300"
              >
                IG
              </a>
              <a
                href="#"
                aria-label="TikTok"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white shadow-sm hover:border-neutral-300"
              >
                TT
              </a>
              <a
                href="#"
                aria-label="Pinterest"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white shadow-sm hover:border-neutral-300"
              >
                P
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-200 bg-white/95">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 text-[11px] text-neutral-500 sm:flex-row sm:px-6 md:px-8">
          <p>
            © {new Date().getFullYear()} Lazy Hair Day. All rights reserved.
          </p>
          <div className="flex gap-3">
            <a href="#" className="hover:text-neutral-800">
              Privacy Policy
            </a>
            <span className="h-1 w-1 rounded-full bg-neutral-300" />
            <a href="#" className="hover:text-neutral-800">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

