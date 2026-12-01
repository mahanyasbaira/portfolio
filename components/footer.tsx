import { profile } from '@/content/profile';
import { CurrentYear } from '@/components/current-year';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-2 py-8 text-muted md:flex-row md:justify-between">
        <p>
          {profile.name}, {profile.tagline}
        </p>
        <p>
          &copy; <CurrentYear />
        </p>
      </div>
    </footer>
  );
}
