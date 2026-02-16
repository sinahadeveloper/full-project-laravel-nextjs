import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ maxWidth: 600, margin: '2rem auto' }}>
      <h1>Laravel 12 + Next.js 16.1 Secure Integration</h1>
      <p>Authentication uses Laravel Sanctum with httpOnly cookies and CSRF protection.</p>
      <Link href="/login">Go to login</Link>
    </main>
  );
}
