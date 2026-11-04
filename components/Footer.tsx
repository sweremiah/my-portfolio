import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>{profile.location}</p>
    </footer>
  );
}
