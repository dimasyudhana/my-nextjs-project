// app/error.tsx
'use client';

import { useEffect } from 'react';
import { Typography } from '@/components/atoms/Typography/Typography';
import { Button } from '@/components/atoms/Button/Button'; // Menggunakan Named Import sesuai deklarasi fungsi Button

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    // Log error untuk kebutuhan debugging/monitoring
    console.error('Captured by global error boundary:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 text-center">
      <div className="max-w-md p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
          ⚠️
        </div>
        
        {/* REQ 12.1: Menampilkan pesan seragam untuk unhandled errors */}
        <Typography variant="h2" className="text-gray-900 mb-2 font-semibold">
          Layanan sedang tidak tersedia
        </Typography>
        
        <Typography variant="body" color="muted" className="mb-6 block text-sm">
          Terjadi kesalahan internal pada sistem kami. Silakan coba memuat ulang halaman dalam beberapa saat.
        </Typography>

        {/* Menggunakan variasi Button atom yang valid sesuai dengan ButtonProps */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={reset} variant="primary" size="md">
            Coba Lagi
          </Button>
          <Button onClick={() => window.location.href = '/'} variant="secondary" size="md">
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </div>
  );
}