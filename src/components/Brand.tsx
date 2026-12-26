import { Waves } from "lucide-react";

export { sections } from "../routes";

export function Brand() {
  return (
    <span className="inline-flex items-center gap-2 font-serif font-bold text-2xl">
      <Waves className="text-neutral-900" size={34} />
      Malumela
    </span>
  );
}
