import type { Project } from "@/data/projects";

type DetailSection = {
  title: string;
  bullets: string[];
};

export type ProjectDetail = {
  intro: string;
  sections: DetailSection[];
  closingTitle: string;
  closing: string;
  signOff: string;
};

export const projectDetails: Record<Project["id"], ProjectDetail> = {
  fenderbud: {
    intro: "More than a car companion. Your complete automotive ownership ecosystem. FenderBud makes owning and maintaining a vehicle smarter, simpler and more connected. Whether you’re monitoring your car’s health, keeping track of maintenance, navigating an unexpected breakdown or finding a trusted automotive specialist nearby, FenderBud brings everything you need into one seamless experience.",
    sections: [
      { title: "Smart Garage & Vehicle Management", bullets: ["Keep multiple vehicles organised in one place.", "Monitor vehicle health, mileage, fuel range and essential performance metrics.", "Access vehicle specifications, service records and maintenance schedules."] },
      { title: "Live Vehicle Intelligence", bullets: ["Stay informed with connected vehicle telemetry and diagnostic reports.", "Monitor engine health, tyre pressure, battery status and other critical parameters.", "Receive maintenance recommendations and vehicle health updates."] },
      { title: "Emergency & Roadside Assistance", bullets: ["Request emergency assistance with a dedicated SOS feature.", "Access support for flat tyres, battery failures, towing, fuel delivery and lockouts.", "Connect with roadside support services when you need them most."] },
      { title: "Location & Vehicle Security", bullets: ["Keep track of your vehicle’s location and parking status.", "Access location sharing, security monitoring and valet-mode controls.", "Stay informed about vehicle security and movement."] },
      { title: "Discover Trusted Automotive Specialists", bullets: ["Find nearby garages, tyre specialists, dealerships and service providers.", "Explore ratings, reviews, available services and operating hours.", "Navigate to specialists, contact them or book service appointments."] },
    ],
    closingTitle: "A smarter way to own a vehicle.",
    closing: "FenderBud bridges the gap between vehicle monitoring, maintenance management, roadside assistance and automotive service discovery. Instead of switching between disconnected tools and service providers, drivers get a unified view of their vehicle and everything it needs throughout its ownership journey.",
    signOff: "Stay informed. Stay prepared. Stay connected.",
  },
  virgo: {
    intro: "Every conversation matters. Every insight counts. Virgo is an advanced customer support and operations platform designed to help teams manage customer interactions, monitor support performance and stay on top of complex workflows, all from one unified workspace. Move beyond basic ticket management with a data-rich environment that brings support queues, customer information, operational analytics and performance monitoring together.",
    sections: [
      { title: "Support Analytics & Insights", bullets: ["Monitor support activity and operational performance.", "Track important metrics through interactive dashboards and visual reports.", "Identify trends and gain better visibility into support operations."] },
      { title: "Ticket & Request Management", bullets: ["Organise and monitor customer support requests.", "Track ticket statuses, priorities and progress.", "Keep critical issues visible and easier to manage."] },
      { title: "Customer Information & Context", bullets: ["Access detailed customer records and interaction information.", "Keep relevant customer details close to ongoing support workflows.", "Make more informed decisions with better operational context."] },
      { title: "Workflow & Operations Management", bullets: ["Manage support activities through structured operational views.", "Monitor important updates, alerts and issue indicators.", "Keep track of ongoing work and team activity."] },
      { title: "Performance Monitoring", bullets: ["Explore operational data through charts, metrics and detailed tables.", "Understand support activity at a glance.", "Turn complex information into clearer operational insights."] },
    ],
    closingTitle: "More visibility. Better decisions. Smarter support.",
    closing: "Traditional ticket management focuses on resolving individual requests. Virgo takes a broader approach by bringing customer support activity and operational intelligence into the same experience. Its goal is to reduce fragmented workflows, minimise information gaps and give support teams a clearer understanding of what needs attention.",
    signOff: "Less time navigating complexity. More time making every customer interaction count.",
  },
  orbitpay: {
    intro: "Spend smarter. Invest confidently. Save with purpose. Your financial life shouldn’t be scattered across different platforms. OrbitPay brings investing, money management and goal-based saving together in one intuitive experience, giving you a clearer picture of your finances and more control over your financial decisions.",
    sections: [
      { title: "Your Financial Dashboard", bullets: ["Get an overview of your account balance and recent financial activity.", "Access essential financial tools through convenient quick actions.", "Keep your savings goals and investments within reach."] },
      { title: "Explore Markets & Investments", bullets: ["Discover trending stocks and curated investment collections.", "Explore individual assets and their performance.", "Access market statistics and investment information."] },
      { title: "Portfolio Management", bullets: ["Monitor your overall portfolio value and performance.", "Understand your asset allocation through visual breakdowns.", "Keep track of individual holdings and their movements."] },
      { title: "Seamless Money Transfers", bullets: ["Send money through a simple, guided transfer experience.", "Access recent contacts for convenient transactions.", "Review transaction amounts before confirming payments."] },
      { title: "Savings Goals", bullets: ["Create personalised financial goals.", "Monitor progress across different savings categories.", "Keep important milestones visible and stay motivated."] },
      { title: "Spending Analytics", bullets: ["Understand your spending patterns through visual insights.", "Explore spending breakdowns and financial summaries.", "Make more informed decisions about your everyday money."] },
      { title: "Account & Security", bullets: ["Manage your personal profile and account preferences.", "Access security settings and verification options.", "Keep your financial experience organised and accessible."] },
    ],
    closingTitle: "One financial journey. Multiple possibilities.",
    closing: "Many financial products make users navigate separate experiences for investing, transferring money, tracking spending and saving towards personal goals. OrbitPay brings these activities into a connected experience, helping users see the relationship between their everyday financial decisions and long-term ambitions.",
    signOff: "Make your money work towards something bigger.",
  },
  vaulted: {
    intro: "Discover the extraordinary. Trade with confidence. Every detail matters. The world of luxury collectibles is built on rarity, exclusivity and value. But behind every high-value purchase lies a question: can you truly trust what you’re buying? Vaulted reimagines the resale experience through a trust-first marketplace for premium sneakers, luxury watches and coveted collectibles.",
    sections: [
      { title: "Discover Exclusive Collectibles", bullets: ["Explore curated collections of premium sneakers, luxury watches and sought-after pieces.", "Browse products by category and discover unique finds.", "View detailed product information, imagery, pricing and seller details."] },
      { title: "Verified Identity & Security", bullets: ["Complete identity verification through a structured onboarding experience.", "Access identity and biometric verification workflows.", "Establish greater accountability and confidence between marketplace participants."] },
      { title: "Product Authentication", bullets: ["Follow dedicated authentication workflows for listed items.", "Access inspection details and verification records.", "Track authentication progress through a transparent, step-by-step timeline."] },
      { title: "Escrow-Protected Transactions", bullets: ["Complete purchases through a dedicated escrow payment experience.", "Follow transaction progress as items move through the verification process.", "Gain visibility into payment and settlement milestones."] },
      { title: "Seller Payouts & Wallet", bullets: ["Configure your preferred payout destination.", "Monitor settlements and available balances.", "Access purchase history, sales records and transaction details through your Vault Ledger."] },
      { title: "Order & Transaction Tracking", bullets: ["Stay informed about order progress and transaction status.", "Follow important milestones throughout the buying and selling journey.", "Keep your marketplace activity organised in one place."] },
    ],
    closingTitle: "Beyond resale. A marketplace built on confidence.",
    closing: "Traditional resale experiences often place the spotlight on product discovery and competitive pricing, leaving buyers and sellers to navigate the complexities of trust, verification and payment assurance. Vaulted brings these critical stages together, connecting verified identities, product authentication, escrow handling and settlement visibility into one cohesive experience.",
    signOff: "Because what’s valuable deserves to be authentic. Always.",
  },
  "saint-laire": {
    intro: "Saint Flaire brings contemporary streetwear and minimalist aesthetics together through a carefully curated digital shopping experience. Explore a collection of everyday essentials, from statement T-shirts and relaxed trousers to hoodies and sweatshirts, presented through bold editorial imagery and a distinctive monochromatic identity.",
    sections: [
      { title: "Explore the Collection", bullets: ["Browse curated apparel categories and discover everyday essentials.", "Explore T-shirts, trousers, hoodies and sweatshirts.", "Experience a visually consistent collection across the storefront."] },
      { title: "Detailed Product Exploration", bullets: ["Explore individual products through prominent model photography.", "Read product descriptions and view pricing information.", "Discover different colour variations and available options."] },
      { title: "Seamless Shopping Experience", bullets: ["Select your preferred product variations.", "Access convenient Add to Cart and Buy Now actions.", "Review selected products through a dedicated shopping cart."] },
      { title: "A Distinctive Brand Experience", bullets: ["Experience a monochromatic visual identity rooted in minimalism.", "Explore editorial-inspired imagery and expressive typography.", "Discover a storefront designed to keep the brand’s personality at the centre of every interaction."] },
      { title: "Join the Club", bullets: ["Stay connected with the Saint Flaire community.", "Subscribe to brand updates and discover what’s next."] },
    ],
    closingTitle: "More than a storefront. An expression of style.",
    closing: "Many online fashion storefronts prioritise product catalogues and transactional functionality, often allowing the shopping interface to overshadow the identity of the brand. Saint Flaire explores a different approach: bringing editorial storytelling and practical e-commerce functionality into one cohesive experience.",
    signOff: "From the first visual impression to cart review, every interaction follows a considered design language.",
  },
  "custom-donuts": {
    intro: "Why settle for a flavour when you can create your own? Custom Donuts transforms the traditional online donut-ordering experience into an interactive playground for creativity. Instead of simply choosing from a menu, explore ingredients, experiment with donut bases, mix and match toppings, and bring your own creation to life through an immersive visual customisation experience.",
    sections: [
      { title: "Explore the Ingredients", bullets: ["Discover essential ingredients including milk, flour, sugar, eggs, butter and yeast.", "Explore the elements that come together to create your donut.", "Navigate through an interactive ingredient exploration experience."] },
      { title: "Customise Your Donut", bullets: ["Explore different donut base options.", "Experiment with a variety of topping combinations.", "Personalise your creation through simple, guided selections."] },
      { title: "See Your Creation Come to Life", bullets: ["Experience visual product previews as you customise.", "Explore different combinations through dynamic visual changes.", "Enjoy fluid transitions and smooth element movements throughout the experience."] },
      { title: "Review Your Creation", bullets: ["Preview your customised donut before proceeding.", "Review the selected options and itemised order summary.", "Keep track of your creation and its total price."] },
      { title: "A Seamless Ordering Journey", bullets: ["Move through a structured, step-by-step ordering experience.", "Proceed from customisation to checkout with ease.", "Enjoy a cohesive experience from your first selection to order confirmation."] },
    ],
    closingTitle: "Not just an order. An experience.",
    closing: "Conventional food ordering often makes product customisation feel like a series of disconnected selections. Custom Donuts makes the creation process itself the experience: every choice contributes to a visual outcome, while carefully choreographed animations and seamless transitions connect individual interactions into one continuous journey.",
    signOff: "Explore. Experiment. Customise. Enjoy.",
  },
};
