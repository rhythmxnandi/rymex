export type Project = {
  id: "virgo" | "fenderbud" | "orbitpay" | "vaulted" | "custom-donuts" | "saint-laire";
  name: string;
  description: string;
  videoFile: string;
  screens: string[];
};

export const projects: Project[] = [
  {
    id: "virgo",
    name: "Virgo",
    description: "In environments where every metric, alert, and decision matters, fragmented information can quickly become a bottleneck. Virgo is a data-driven SaaS platform designed to transform complex operational workflows into a unified, intelligent workspace. Bringing analytics, real-time monitoring, performance insights, alerts, and data management together through a powerful dashboard experience, Virgo helps users cut through information overload, identify what matters, and stay in control. Built around precision, visibility, and efficiency, it reimagines how teams interact with complex systems and make sense of the data driving their operations.",
    videoFile: "/videos/virgo.mp4",
    screens: ["0. Splash Screen.webp", "1. Overview dashboard.webp", "2. Unified inbox.webp", "3. Ticket Resolution Workspace -  NS-4092.webp", "4. Customer profile - marcus vance.webp", "5. Team workload and capacity.webp", "6. SLA monitoring.webp", "7. Analytics and reports.webp", "8. Saved views.webp", "9. Workflow rules.webp", "10. Team and permissions.webp", "11. Package tracking.webp", "14. Prototyping.webp"],
  },
  {
    id: "fenderbud",
    name: "FenderBud",
    description: "Owning a car should be as seamless as driving one. Yet, managing vehicle health, maintenance, documentation, security, and roadside assistance often means navigating disconnected services and scattered information. FenderBud reimagines this experience through a unified automotive ownership platform that brings everything together. Starting from real-time vehicle intelligence and predictive maintenance to intelligent tracking, emergency assistance, and curated automotive services. Designed to give every owner greater control, confidence, and connection with their machine, FenderBud transforms everyday car ownership into a smarter, more effortless experience. ",
    videoFile: "/videos/fenderbud.mp4",
    screens: ["1) FenderBud Splash Screen.webp", "2) FenderBud Home page.webp", "3) FenderBud Vehicle specific.webp", "4) FenderBud Live location.webp", "5) FenderBud Vehicle services.webp", "6) FenderBud SOS Emergency services.webp", "7) FenderBud screen set.webp", "8) FenderBud Prototyping.webp"],
  },
  {
    id: "orbitpay",
    name: "OrbitPay",
    description: "Managing money shouldn't mean juggling multiple platforms to save, invest, spend, and grow your wealth. OrbitPay brings these financial essentials together in one intuitive experience, empowering users to explore investment opportunities, track their portfolios, manage everyday transactions, and work towards meaningful savings goals. From discovering market trends to making informed investment decisions and understanding spending habits, OrbitPay transforms complex financial activities into a seamless, accessible, and rewarding journey, putting greater control of your financial future right at your fingertips.",
    videoFile: "/videos/orbitpay.mp4",
    screens: ["1) Splash Screen.webp", "2) Welcome & Onboarding.webp", "3) Sign Up.webp", "4) Identity Verification (KYC).webp", "5) Home Dashboard.webp", "6) Investment Discovery.webp", "7) Investment Details.webp", "8) Portfolio Overview.webp", "9) Buy.webp", "10) Savings Goals.webp", "11) Transaction History.webp", "12) Send & Receive Money.webp", "13) Spending Analytics & AI Insights.webp", "14) Profile & Security Settings.webp", "15) Orbit pay screens set.webp", "16) Screenshot 2026-12-02 211619.webp"],
  },
  {
    id: "vaulted",
    name: "Vaulted",
    description: "The thrill of owning a rare timepiece or coveted sneaker should never come with the uncertainty of buying it. VAULTED reimagines high-value resale through a premium marketplace built around authenticity, security, and transparency. From discovering exclusive pieces and verifying seller identities to item authentication, escrowprotected transactions, and transparent payment tracking, every interaction is designed to make buying and selling with confidence effortless. More than a resale platform, VAULTED brings trust to the forefront of collectible commerce, ensuring that what's valuable is always worth believing in.",
    videoFile: "/videos/vaulted.mp4",
    screens: ["1. Splash.webp", "2.1 Auth (White Background).webp", "2.2 OTP Verification.webp", "3.1 Govt. ID & AI Selfie (Step 2).webp", "3.2 Payout Method (Step 3).webp", "4. Explore.webp", "5. Item Detail.webp", "6. Checkout & Escrow.webp", "7. Submit Item.webp", "8. Scanner.webp", "9. Price checker.webp", "10. Legit check tracker.webp", "11. Activity.webp", "12. Order Tracker.webp", "13. Dispute centre.webp", "14. Wallet.webp", "15. Profile.webp", "16. Vaulted screen set.webp"],
  },
  {
    id: "custom-donuts",
    name: "Custom Donuts",
    description: "What if ordering a donut felt just as delightful as eating one? This interactive ecommerce experience transforms a simple purchase into a playful, highly engaging customisation journey. From exploring ingredients and selecting bases to experimenting with toppings and creating a donut of your own, every interaction is brought to life through fluid animations, seamless transitions, and thoughtfully choreographed element movements. Combining expressive visuals, immersive product previews, and intuitive step-by-step navigation, the experience explores how motion-driven UI/UX design can turn an ordinary online ordering process into something memorable, engaging, and genuinely fun. ",
    videoFile: "/videos/custom-donuts.mp4",
    screens: ["Frame 1.webp", "Frame 2.webp", "Frame 3.webp", "Frame 4.webp", "Frame 5.webp", "Frame 6.webp", "Frame 7.webp", "Frame 8.webp", "Frame 9.webp", "Frame 10.webp", "Frame 11.webp", "Frame 12.webp", "Frame 14.webp", "Frame 15.webp", "Frame 17.webp", "Frame 18.webp", "MacBook Pro 14_ - 4.webp", "MacBook Pro 14_ - 5.webp", "MacBook Pro 14_ - 7.webp", "MacBook Pro 14_ - 8.webp", "MacBook Pro 14_ - 9.webp", "MacBook Pro 14_ - 10.webp", "MacBook Pro 14_ - 11.webp", "MacBook Pro 14_ - 12.webp", "MacBook Pro 14_ - 13.webp", "MacBook Pro 14_ - 14.webp", "MacBook Pro 14_ - 15.webp", "MacBook Pro 14_ - 16.webp", "Donut prototyping.webp"],
  },
  {
    id: "saint-laire",
    name: "Saint Flaire",
    description: "How do you translate the elegance of a fashion label into an intuitive digital shopping experience? SAINTFLAIRE explores this through a minimalist, editorial-inspired ecommerce interface that balances visual storytelling with purposeful UX. From intuitive product discovery and structured category navigation to detailed product pages, seamless variant and size selection, and a streamlined cart experience, every interaction is designed to reduce friction while keeping the brand's identity at the forefront. A study in how thoughtful UI/UX design can turn a simple online storefront into an engaging, cohesive fashion experience. ",
    videoFile: "/videos/saint-laire.mp4",
    screens: ["5.webp", "6.webp", "7.webp", "8.webp", "10.webp", "11.webp", "12.webp", "13.webp", "14.webp", "15.webp", "16.webp", "17.webp", "18.webp", "19.webp", "20.webp", "21.webp", "22.webp", "24 Screenshot 2026-12-02 213844.webp"],
  },
];
