import React from 'react';
import { CheckSquare, Code2, School, ServerOff } from 'lucide-react';
import { SCHOOL_IDENTITY, SOURCE_AUDIT } from '../data/curriculum';
import { SchoolLogoPlaceholder } from './SchoolLogoPlaceholder';

export const CreditsAndGuideView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Profil Sekolah, Panduan Penggantian Logo &amp; Deployment Statis
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Informasi identitas satuan pendidikan, kredit pengembang pembelajaran, arsitektur tanpa backend, serta catatan kelengkapan modul.
        </p>
      </div>

      {/* Identitas Sekolah & Placeholder Logo */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start gap-5">
          <SchoolLogoPlaceholder className="h-20 w-20" />
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <School className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {SCHOOL_IDENTITY.schoolName}
              </h2>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200">
              Mata Pelajaran: <strong>{SCHOOL_IDENTITY.subject}</strong> · {SCHOOL_IDENTITY.phase} ·{' '}
              {SCHOOL_IDENTITY.grade}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Guru Pengampu: <strong>{SCHOOL_IDENTITY.teachers}</strong> · Tahun Ajaran:{' '}
              <strong>{SCHOOL_IDENTITY.academicYear}</strong>
            </p>
            <p className="mt-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <strong>Cara Mengganti Placeholder Logo Sekolah:</strong> Simpan file logo resmi (PNG/SVG) di{' '}
              <code className="font-mono-tabular">public/assets/logo-sdn-pagebarang01.png</code>, lalu perbarui komponen{' '}
              <code className="font-mono-tabular">src/components/SchoolLogoPlaceholder.tsx</code> sesuai instruksi komentar di dalamnya.
            </p>
          </div>
        </div>
      </section>

      {/* Arsitektur Statis & Batasan */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <ServerOff className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Arsitektur Hosting Statis (GitHub Pages Ready)
          </h2>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-600 dark:text-slate-300">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="font-display font-bold text-slate-900 dark:text-white">
              Tanpa Backend &amp; Tanpa API Key
            </h3>
            <p className="mt-1.5 leading-relaxed">
              Aplikasi dibangun menggunakan React + TypeScript + Vite + Tailwind CSS secara statis murni. Seluruh data progres murid, refleksi, nilai latihan/UAS, lencana XP, dan papan skor disimpan lokal di browser perangkat (<code className="font-mono-tabular">localStorage</code>).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="font-display font-bold text-slate-900 dark:text-white">
              Batasan Layanan Eksternal
            </h3>
            <p className="mt-1.5 leading-relaxed">
              Karena tidak ada server pusat/database atau akun login, papan skor dan portofolio murid hanya tersimpan pada masing-masing perangkat yang dipakai murid. Untuk publikasi GitHub Pages, cukup jalankan <code className="font-mono-tabular">npm run build</code> dan unggah isi folder <code className="font-mono-tabular">dist/</code> (atau atur <code className="font-mono-tabular">base: &apos;./&apos;</code> di <code className="font-mono-tabular">vite.config.ts</code> bila memakai sub-path repositori).
            </p>
          </div>
        </div>
      </section>

      {/* Daftar Hal yang Perlu Dilengkapi Guru */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Daftar Hal yang Dapat Dilengkapi Guru (GURU FA – GURU IY)
          </h2>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
          <li>1. Menyediakan logo resmi SD Negeri Pagebarang 01 untuk mengganti placeholder SVG.</li>
          <li>
            2. Melampirkan atau memverifikasi halaman materi inti buku sumber yang belum tersedia ({SOURCE_AUDIT.missingPages.join('; ')}).
          </li>
          <li>
            3. Meninjau rumusan TP dan IKTP rekomendasi agar selaras penuh dengan dokumen RPP/Modul Ajar guru di kelas.
          </li>
          <li>
            4. Opsional: Menambahkan tautan video rekaman demonstrasi guru sendiri pada data video pembelajaran.
          </li>
        </ul>
      </section>

      {/* Struktur Teknis */}
      <section className="a11y-card rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-slate-700 dark:text-slate-200" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Perintah Menjalankan &amp; Publikasi
          </h2>
        </div>
        <div className="mt-3 space-y-2 font-mono-tabular text-xs text-slate-700 dark:text-slate-300">
          <p>• Instalasi dependensi: <strong>npm install</strong></p>
          <p>• Jalankan mode pengembangan (port 3000): <strong>npm run dev</strong></p>
          <p>• Periksa tipe TypeScript: <strong>npm run lint</strong></p>
          <p>• Build produksi statis (folder dist/): <strong>npm run build</strong></p>
        </div>
      </section>
    </div>
  );
};
