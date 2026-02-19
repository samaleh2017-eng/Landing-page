import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { footerLinks } from "@/data/content";

function LogoSvg() {
  return (
    <svg width="90" height="20" viewBox="0 0 90 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="16" fill="white" fontSize="17" fontWeight="600" fontFamily="Inter Variable, sans-serif" letterSpacing="-0.02em">
        Looper
      </text>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 pb-8 pt-16">
      <div className="rounded-3xl ring-1 ring-white/5 bg-zinc-900/40 p-8 md:p-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1L12 4.5V9.5L7 13L2 9.5V4.5L7 1Z" fill="white" fillOpacity="0.9" />
                </svg>
              </div>
              <LogoSvg />
            </a>
            <p className="text-zinc-400 text-sm max-w-sm leading-relaxed">
              AI-native automation that connects every tool, every team, every decision — in one intelligent layer.
            </p>
            <div className="flex gap-2 max-w-sm">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-zinc-900/80 border-zinc-700/50 text-sm rounded-full px-4 placeholder:text-zinc-500 focus-visible:ring-blue-500/30"
              />
              <Button className="rounded-full bg-white text-black hover:bg-zinc-200 text-sm px-5 shrink-0">
                Subscribe
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs uppercase tracking-wider text-zinc-500 mb-4">Product</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-zinc-500 mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-zinc-500 mb-4">Social</h4>
              <ul className="space-y-3">
                {footerLinks.social.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">&copy; 2025 Loopra Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
