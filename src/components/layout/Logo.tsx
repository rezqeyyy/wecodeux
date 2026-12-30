import Link from 'next/link';

export function Logo() {
  return (
    <Link className="logo" href="/">
      <svg viewBox="0 0 20 14" aria-hidden="true">
        <path fill="#fff" d="M0 0h4v10H0zM16 0h4v10h-4zM8 4h4v6H8z" />
        <path fill="#c9b8ff" d="M4 10h4v4H4zM12 10h4v4h-4z" />
      </svg>
      WeCodeUX
    </Link>
  );
}
