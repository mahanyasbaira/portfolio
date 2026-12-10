import { profile } from '@/content/profile';
import { CurrentYear } from '@/components/current-year';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page py-8 text-center text-sm text-muted">
        <p>
          &copy; <CurrentYear /> {profile.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
