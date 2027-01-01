import { brand } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white py-12">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-4 text-xs leading-relaxed text-stone-500">
          {brand.dsheaDisclaimer}
        </p>
        <p className="text-xs text-stone-500">
          {brand.pregnancyWarning}
        </p>
        <p className="mt-8 text-xs text-stone-400">
          © {new Date().getFullYear()} Nava Bloom. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
