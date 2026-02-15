import Link from "next/link";

const links = [
  { href: "/", label: "Treatment Session" },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
  { href: "/users", label: "User Management" },
  { href: "/learning", label: "Learning Mode" }
];

function MenuIcon() {
  return (
    <svg className="menu-icon" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8" fill="#f3d6c7" />
      <path d="M6 10h8M10 6v8" stroke="#8b2f1a" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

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
          <MenuIcon />
          <span>{item.label}</span>
        </Link>
      ))}
    </aside>
  );
}
