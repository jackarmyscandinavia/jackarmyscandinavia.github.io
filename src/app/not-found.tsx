import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Fant ikke siden',
};

export default function NotFound() {
  return (
    <article>
      <h1>Fant ikke siden</h1>
      <p>Siden du lette etter finnes ikke, eller er flyttet.</p>
      <p>
        <Link href="/">Gå til forsiden</Link>
      </p>
    </article>
  );
}
