import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/content";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

function LogoSvg() {
  return (
    <svg width="90" height="20" viewBox="0 0 90 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="16" fill="white" fontSize="17" fontWeight="600" fontFamily="Inter Variable, sans-serif" letterSpacing="-0.02em">
        Looper
      </text>
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
      <a href="#" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L12 4.5V9.5L7 13L2 9.5V4.5L7 1Z" fill="white" fillOpacity="0.9" />
          </svg>
        </div>
        <LogoSvg />
      </a>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="hidden md:block">
        <a
          href="#"
          className="text-xs px-4 py-2 rounded-full bg-zinc-900 ring-1 ring-white/10 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all"
        >
          Launch App
        </a>
      </div>

      <div className="md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="text-zinc-400 hover:text-white p-1">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-zinc-950 border-zinc-800 w-[280px]">
            <div className="flex flex-col gap-6 pt-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-lg text-zinc-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#"
                className="mt-4 text-sm px-4 py-2.5 rounded-full bg-zinc-900 ring-1 ring-white/10 text-zinc-300 text-center"
              >
                Launch App
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
