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
    screens: ["0. Splash Screen.png", "1. Overview dashboard.png", "2. Unified inbox.png", "3. Ticket Resolution Workspace - #NS-4092.png", "4. Customer profile - marcus vance.png", "5. Team workload and capacity.png", "6. SLA monitoring.png", "7. Analytics and reports.png", "8. Saved views.png", "9. Workflow rules.png", "10. Team and permissions.png", "11. Package tracking.png", "14. Screenshot 2026-12-02 212246.png", "15. Prototyping.png"],
  },
  {
    id: "fenderbud",
    name: "FenderBud",
    description: "Owning a car should be as seamless as driving one. Yet, managing vehicle health, maintenance, documentation, security, and roadside assistance often means navigating disconnected services and scattered information. FenderBud reimagines this experience through a unified automotive ownership platform that brings everything together. Starting from real-time vehicle intelligence and predictive maintenance to intelligent tracking, emergency assistance, and curated automotive services. Designed to give every owner greater control, confidence, and connection with their machine, FenderBud transforms everyday car ownership into a smarter, more effortless experience. ",
    videoFile: "/videos/fenderbud.mp4",
    screens: ["1) FenderBud Splash Screen.png", "2) FenderBud Home page.png", "3) FenderBud Vehicle specific.png", "4) FenderBud Live location.png", "5) FenderBud Vehicle services.png", "6) FenderBud SOS Emergency services.png", "7) FenderBud screen set.png", "8) FenderBud Prototyping.png"],
  },
  {
    id: "orbitpay",
    name: "OrbitPay",
    description: "Managing money shouldn't mean juggling multiple platforms to save, invest, spend, and grow your wealth. OrbitPay brings these financial essentials together in one intuitive experience, empowering users to explore investment opportunities, track their portfolios, manage everyday transactions, and work towards meaningful savings goals. From discovering market trends to making informed investment decisions and understanding spending habits, OrbitPay transforms complex financial activities into a seamless, accessible, and rewarding journey, putting greater control of your financial future right at your fingertips.",
    videoFile: "/videos/orbitpay.mp4",
    screens: ["1) Splash Screen.png", "2) Welcome & Onboarding.png", "3) Sign Up.png", "4) Identity Verification (KYC).png", "5) Home Dashboard.png", "6) Investment Discovery.png", "7) Investment Details.png", "8) Portfolio Overview.png", "9) Buy.png", "10) Savings Goals.png", "11) Transaction History.png", "12) Send & Receive Money.png", "13) Spending Analytics & AI Insights.png", "14) Profile & Security Settings.png", "15) Orbit pay screens set.png", "16) Screenshot 2026-12-02 211619.png"],
  },
  {
    id: "vaulted",
    name: "Vaulted",
    description: "The thrill of owning a rare timepiece or coveted sneaker should never come with the uncertainty of buying it. VAULTED reimagines high-value resale through a premium marketplace built around authenticity, security, and transparency. From discovering exclusive pieces and verifying seller identities to item authentication, escrowprotected transactions, and transparent payment tracking, every interaction is designed to make buying and selling with confidence effortless. More than a resale platform, VAULTED brings trust to the forefront of collectible commerce, ensuring that what's valuable is always worth believing in.",
    videoFile: "/videos/vaulted.mp4",
    screens: ["1. Splash.png", "2.1 Auth (White Background).png", "2.2 OTP Verification.png", "3.1 Govt. ID & AI Selfie (Step 2).png", "3.2 Payout Method (Step 3).png", "4. Explore.png", "5. Item Detail.png", "6. Checkout & Escrow.png", "7. Submit Item.png", "8. Scanner.png", "9. Price checker.png", "10. Legit check tracker.png", "11. Activity.png", "12. Order Tracker.png", "13. Dispute centre.png", "14. Wallet.png", "15. Profile.png", "16. Vaulted screen set.png"],
  },
  {
    id: "custom-donuts",
    name: "Custom Donuts",
    description: "What if ordering a donut felt just as delightful as eating one? This interactive ecommerce experience transforms a simple purchase into a playful, highly engaging customisation journey. From exploring ingredients and selecting bases to experimenting with toppings and creating a donut of your own, every interaction is brought to life through fluid animations, seamless transitions, and thoughtfully choreographed element movements. Combining expressive visuals, immersive product previews, and intuitive step-by-step navigation, the experience explores how motion-driven UI/UX design can turn an ordinary online ordering process into something memorable, engaging, and genuinely fun. ",
    videoFile: "/videos/custom-donuts.mp4",
    screens: ["Frame 1.png", "Frame 2.png", "Frame 3.png", "Frame 4.png", "Frame 5.png", "Frame 6.png", "Frame 7.png", "Frame 8.png", "Frame 9.png", "Frame 10.png", "Frame 11.png", "Frame 12.png", "Frame 14.png", "Frame 15.png", "Frame 17.png", "Frame 18.png", "MacBook Pro 14_ - 4.png", "MacBook Pro 14_ - 5.png", "MacBook Pro 14_ - 6.png", "MacBook Pro 14_ - 7.png", "MacBook Pro 14_ - 8.png", "MacBook Pro 14_ - 9.png", "MacBook Pro 14_ - 10.png", "MacBook Pro 14_ - 11.png", "MacBook Pro 14_ - 12.png", "MacBook Pro 14_ - 13.png", "MacBook Pro 14_ - 14.png", "MacBook Pro 14_ - 15.png", "MacBook Pro 14_ - 16.png", "Donut screen set.png", "Donut prototyping.png"],
  },
  {
    id: "saint-laire",
    name: "Saint Flaire",
    description: "How do you translate the elegance of a fashion label into an intuitive digital shopping experience? SAINTFLAIRE explores this through a minimalist, editorial-inspired ecommerce interface that balances visual storytelling with purposeful UX. From intuitive product discovery and structured category navigation to detailed product pages, seamless variant and size selection, and a streamlined cart experience, every interaction is designed to reduce friction while keeping the brand's identity at the forefront. A study in how thoughtful UI/UX design can turn a simple online storefront into an engaging, cohesive fashion experience. ",
    videoFile: "/videos/saint-laire.mp4",
    screens: ["5.png", "6.png", "7.png", "8.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", "21.png", "22.png", "23 Saintflaire screen set (1).png", "24 Screenshot 2026-12-02 213844.png"],
  },
];
