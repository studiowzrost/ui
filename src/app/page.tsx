import { PlaygroundShell } from "@/components/playground/playground-shell";
import { REGISTRY_ITEMS } from "@/registry";

export default function Home() {
  return <PlaygroundShell items={REGISTRY_ITEMS} />;
}
