'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0F172A] to-black text-white px-6 py-12">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT - Text */}
        <div className="space-y-6">
          <span className="inline-block px-4 py-1 text-sm rounded-full bg-orange-600/20 text-orange-400 font-medium">
            ● Learn on your terms
          </span>

          <h1 className="text-5xl font-bold leading-tight">
            Further <span className="text-orange-500">Academy</span>
          </h1>

          <p className="text-gray-400">
            Break boundaries: Elevate your English, anytime, anywhere.
          </p>

          <p className="text-lg font-medium">
            Advance at your own pace with practical, real-world courses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="#"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
              Explore All Courses →
            </Link>
            <Link
              href="#"
              className="text-white/70 hover:text-white font-medium underline underline-offset-4"
            >
              More About Further →
            </Link>
          </div>
        </div>

        {/* RIGHT - Video or Image */}
        <div className="relative w-full h-64 md:h-[360px] rounded-2xl overflow-hidden shadow-lg">
          <iframe width="560" height="315" src="https://www.youtube.com/embed/Q_mfg5gTuEE?si=tC4nEW4pZlCjfvSu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

          {/* Overlay Text */}
          <div className="absolute bottom-4 left-4 right-4 text-white text-lg font-semibold drop-shadow-lg">
            ¿Qué vas a encontrar en el{' '}
            <span className="text-yellow-400">Further Academy</span>?
          </div>
        </div>
      </div>
    </main>
  );
}
