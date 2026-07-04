// app/not-found.tsx
import Link from 'next/link';
import { Typography } from '@/components/atoms/Typography/Typography';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 text-center">
      <div className="max-w-md">
        <Typography variant="h1" className="text-9xl font-extrabold text-gray-300 mb-2">
          404
        </Typography>
        
        {/* REQ 12.2: Teks penjelasan yang bermakna */}
        <Typography variant="h2" className="text-gray-900 mb-3">
          Halaman Tidak Ditemukan
        </Typography>
        
        <Typography variant="body" color="muted" className="mb-8">
          Maaf, tautan yang Anda tuju mungkin telah dihapus, diubah namanya, atau sedang tidak tersedia untuk sementara waktu.
        </Typography>

        {/* Tautan kembali ke beranda */}
        <Link 
          href="/" 
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}