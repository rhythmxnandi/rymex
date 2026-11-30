export type Project = {
  id: "virgo" | "fenderbud" | "orbitpay" | "vaulted" | "custom-donuts" | "saint-laire";
  name: string;
  description: string;
  videoFile: string;
};

export const projects: Project[] = [
  {
    id: "virgo",
    name: "Virgo",
    description: "A digital product design case study. The full project story and prototype are coming soon.",
    videoFile: "/videos/virgo.mp4",
  },
  {
    id: "fenderbud",
    name: "FenderBud",
    description: "A digital product design case study. The full project story and prototype are coming soon.",
    videoFile: "/videos/fenderbud.mp4",
  },
  {
    id: "orbitpay",
    name: "OrbitPay",
    description: "A digital product design case study. The full project story and prototype are coming soon.",
    videoFile: "/videos/orbitpay.mp4",
  },
  {
    id: "vaulted",
    name: "Vaulted",
    description: "A digital product design case study. The full project story and prototype are coming soon.",
    videoFile: "/videos/vaulted.mp4",
  },
  {
    id: "custom-donuts",
    name: "Custom Donuts",
    description: "A digital product design case study. The full project story and prototype are coming soon.",
    videoFile: "/videos/custom-donuts.mp4",
  },
  {
    id: "saint-laire",
    name: "Saint Flaire",
    description: "A digital product design case study. The full project story and prototype are coming soon.",
    videoFile: "/videos/saint-laire.mp4",
  },
];
