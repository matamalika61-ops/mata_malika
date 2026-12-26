import { Waves } from "lucide-react";

export const sections = [
  { name: "Home", path: "#home" },
  { name: "Key Figures", path: "#facts" },
  { name: "About the Project", path: "#project" },
  { name: "Infrastructure", path: "#infrastructure" },
  { name: "Gallery", path: "#gallery" },
];

export function Brand() {
  return (
    <span className="inline-flex items-center gap-2 font-serif font-bold text-2xl">
      <Waves className="text-law-gold" size={34} />
      Malumela
    </span>
  );
}
