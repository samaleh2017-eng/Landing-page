export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

export const stats = [
  { value: "500K+", label: "Workflows executed monthly" },
  { value: "99.9%", label: "Uptime SLA guaranteed" },
  { value: "<50ms", label: "Average response time" },
  { value: "200+", label: "Native integrations" },
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Connect your data",
    description:
      "Link your tools (CRM, email, database, spreadsheets). Loopra unifies events and keeps everything in sync.",
    tags: ["CRM", "Email", "Database", "Sheets"],
  },
  {
    step: "02",
    title: "Build with AI instructions",
    description:
      "Describe your automation. Loopra generates steps, conditions, and routing so your workflow is ready to run.",
    example:
      '"When a lead replies, score it, assign an owner, and send a follow-up email."',
  },
  {
    step: "03",
    title: "Launch, monitor, optimize",
    description:
      "Go live with confidence. Monitor every run, get alerts, and improve performance with clear logs and outcomes.",
    tags: ["Real-time logs", "Alerts", "Analytics"],
  },
];

export const testimonials = [
  {
    quote:
      "Loopra completely changed how we handle deployment incidents. The self-healing workflows saved us 200+ engineering hours last month.",
    name: "Alex Chen",
    role: "CTO at Vertex",
    featured: false,
  },
  {
    quote:
      "The ability to visualize and debug AI agents in real-time is a game changer. We shipped our gen-AI product 3x faster.",
    name: "Sarah Jenkins",
    role: "VP Engineering, Nova",
    featured: true,
  },
  {
    quote:
      "Finally, an automation platform that treats infrastructure as code. The Git integration allows us to version control our entire business logic.",
    name: "David Kim",
    role: "DevOps Lead, Stripe",
    featured: false,
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  cta: string;
}

export const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    subtitle: "For side projects",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Perfect for exploring Loopra capabilities.",
    features: [
      "Up to 3 active workflows",
      "100 AI runs / month",
      "Community Support",
      "Basic integrations",
    ],
    cta: "Get Started Free",
  },
  {
    id: "pro",
    name: "Pro",
    subtitle: "For scaling startups",
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: "Everything in Starter, plus advanced features.",
    features: [
      "Unlimited workflows",
      "10,000 AI runs / month",
      "Priority Support",
      "All integrations",
      "Custom webhooks",
    ],
    cta: "Start Free Trial",
  },
  {
    id: "enterprise",
    name: "Business",
    subtitle: "For large teams",
    monthlyPrice: 199,
    yearlyPrice: 159,
    description: "Enterprise-grade automation at scale.",
    features: [
      "Unlimited everything",
      "Custom AI models",
      "Dedicated support",
      "SSO & SAML",
      "SLA guarantee",
      "On-premise option",
    ],
    cta: "Contact Sales",
  },
];

export const footerLinks = {
  product: ["Features", "Integrations", "Pricing", "Changelog"],
  company: ["About", "Blog", "Careers", "Contact"],
  social: ["Twitter", "GitHub", "Discord", "LinkedIn"],
};
