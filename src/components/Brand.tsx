import { Waves } from "lucide-react";

export const sections = [
  { name: "Home", path: "#home" },
  { name: "Key Figures", path: "#facts" },
  { name: "Our Mission", path: "#mission" },
  { name: "About the Project", path: "#project" },
  { name: "Infrastructure", path: "#infrastructure" },
  { name: "Cascade", path: "#cascade" },
  { name: "Community", path: "#community" },
  { name: "News", path: "#news" },
  { name: "Gallery", path: "#gallery" },
];

export function Brand() {
  return (
    <span className="inline-flex items-center gap-2 font-serif font-bold text-2xl">
      <Waves className="text-neutral-900" size={34} />
      Malumela
    </span>
  );
}
