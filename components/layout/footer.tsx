import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            Premium surplus food discovery and circular waste routing for modern Indian food businesses.
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold">Product</h4>
          {["Customer Home", "Restaurant Dashboard", "Onboarding"].map((label) => (
            <Link key={label} href={label === "Onboarding" ? "/onboarding" : label === "Customer Home" ? "/customer" : "/restaurant"} className="block text-sm text-muted-foreground hover:text-foreground">
              {label}
            </Link>
          ))}
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold">Company</h4>
          {["Sustainability", "Partner Network", "Trust & Safety"].map((label) => (
            <span key={label} className="block text-sm text-muted-foreground">
              {label}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
