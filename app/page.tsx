'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { searchMovies, getSlug } from '@/lib/movies';

export default function HomePage() {
  const [query, setQuery] = useState('');

  const movies = useMemo(() => searchMovies(query), [query]);

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="border-b border-[#2a2a2a]">
        <div className="mx-auto max-w-6xl w-full px-6 py-8 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-serif tracking-tight text-[#f0ece4]">
              经典电影
            </h1>
            <p className="text-sm text-[#8a8a8a] mt-1 tracking-wide uppercase">
              Classic Cinema · 影史佳作
            </p>
          </div>
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索片名、导演、类型…"
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-sm text-[#f0ece4] placeholder:text-[#5a5a5a] outline-none transition-colors focus:border-[#d4a84b]"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-6xl w-full px-6 py-8">
        {movies.length === 0 ? (
          <p className="text-center text-[#5a5a5a] py-16 text-sm">
            没有找到匹配的电影
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2a2a2a]">
            {movies.map((movie) => (
              <Link
                key={movie.title}
                href={`/movie/${getSlug(movie.title)}`}
                className="block bg-[#0f0f0f] p-5 transition-colors hover:bg-[#1a1a1a] group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-serif font-semibold text-[#f0ece4] group-hover:text-[#d4a84b] transition-colors truncate">
                      {movie.title}
                    </h2>
                    <p className="text-xs text-[#6a6a6a] mt-1 truncate">
                      {movie.director.name}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {movie.genre.slice(0, 2).map((g) => (
                        <span
                          key={g}
                          className="text-[10px] uppercase tracking-wider text-[#6a6a6a] border border-[#2a2a2a] px-2 py-0.5 rounded"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-lg font-mono font-semibold text-[#d4a84b] leading-none">
                      {movie.rating}
                    </span>
                    <span className="text-xs font-mono text-[#5a5a5a]">
                      {movie.year}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-[#2a2a2a] py-6">
        <p className="text-center text-xs text-[#5a5a5a]">
          {movies.length} 部经典电影
        </p>
      </footer>
    </div>
  );
}
