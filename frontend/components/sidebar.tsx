import Link from "next/link";
import type { ComponentType } from "react";

type IconProps = {
  className?: string;
};

type MenuLink = {
  href: string;
  label: string;
  Icon: ComponentType<IconProps>;
};

function TreatmentIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2.5" y="4" width="15" height="10.5" rx="3" fill="#f3d6c7" />
      <path d="M6 9.2h1.6l1.1-2.1l1.8 4.4l1.2-2.3H14" fill="none" stroke="#8b2f1a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.3 14.5l-1.8 2.1m7.2-2.1l1.8 2.1" stroke="#8b2f1a" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function LoginIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <rect x="3.3" y="8.4" width="13.4" height="8.4" rx="2.2" fill="#f3d6c7" />
      <path d="M6.4 8.4V6.9A3.6 3.6 0 0 1 10 3.3a3.6 3.6 0 0 1 3.6 3.6v1.5" fill="none" stroke="#8b2f1a" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="12.4" r="1.1" fill="#8b2f1a" />
    </svg>
  );
}

function RegisterIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <rect x="3.1" y="3.1" width="10.8" height="13.8" rx="1.8" fill="#f3d6c7" />
      <path d="M6.2 7.2h4.8M6.2 10.1h4.8M6.2 13h3.1" stroke="#8b2f1a" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12.7 12.9l2.7-2.7l1.1 1.1l-2.7 2.7l-1.7.5z" fill="#8b2f1a" />
    </svg>
  );
}

function UsersIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="7" r="2.5" fill="#8b2f1a" />
      <circle cx="5.5" cy="8.3" r="1.8" fill="#b15a3e" />
      <circle cx="14.5" cy="8.3" r="1.8" fill="#b15a3e" />
      <path d="M4 15.8c.6-2 2.5-3.2 5-3.2h2c2.5 0 4.4 1.2 5 3.2" fill="#f3d6c7" stroke="#8b2f1a" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function LearningIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3.2 4.4h5.8c1.4 0 2.5.6 3.2 1.4V16c-.7-.7-1.8-1.1-3.2-1.1H3.2z" fill="#f3d6c7" />
      <path d="M16.8 4.4H11c-1.4 0-2.5.6-3.2 1.4V16c.7-.7 1.8-1.1 3.2-1.1h5.8z" fill="#e8c1ae" />
      <path d="M10 6v8M5.3 7.5h2.8M12 7.5h2.8" stroke="#8b2f1a" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const links = [
  { href: "/", label: "Treatment Session", Icon: TreatmentIcon },
  { href: "/login", label: "Login", Icon: LoginIcon },
  { href: "/register", label: "Register", Icon: RegisterIcon },
  { href: "/users", label: "User Management", Icon: UsersIcon },
  { href: "/learning", label: "Learning Mode", Icon: LearningIcon }
] satisfies MenuLink[];

function LogoMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" role="img" aria-label="TCM Assistant logo">
      <defs>
        <linearGradient id="sealGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c75e3f" />
          <stop offset="100%" stopColor="#8b2f1a" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="url(#sealGradient)" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="#f6e5cf" strokeWidth="1.5" opacity="0.75" />
      <path
        d="M32 14c5 8 4 17-4 24c-8 7-9 14-3 20"
        fill="none"
        stroke="#f7e9d8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M33 16c4 7 10 11 17 12c-4 5-9 8-15 8c-5 0-10-2-13-6c5-2 8-7 11-14"
        fill="#f7e9d8"
        opacity="0.92"
      />
      <circle cx="39" cy="24" r="2.2" fill="#8b2f1a" />
    </svg>
  );
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <LogoMark />
        <h1 className="brand-title">TCM Assistant</h1>
      </div>
      {links.map((item) => (
        <Link className="nav-item" href={item.href} key={item.href}>
          <item.Icon className="menu-icon" />
          <span>{item.label}</span>
        </Link>
      ))}
    </aside>
  );
}
