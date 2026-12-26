import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'ZOD staff', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      {children}
    </>
  );
}
