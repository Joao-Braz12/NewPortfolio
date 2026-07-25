import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-5 font-mono text-[0.66rem] text-faint">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.location.city},{" "}
        {profile.location.country}
      </p>
      <p>Build. Break. Fix. Repeat.</p>
    </footer>
  );
}
