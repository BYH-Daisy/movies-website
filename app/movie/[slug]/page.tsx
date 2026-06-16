import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMovieByTitle, getAllMovies } from '@/lib/movies';
import { MoviePoster } from '@/components/movie-poster';

export async function generateStaticParams() {
  const movies = getAllMovies();
  return movies.map((m) => ({ slug: encodeURIComponent(m.title) }));
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = decodeURIComponent(slug);
  const movie = getMovieByTitle(title);

  if (!movie) notFound();

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="border-b border-[#2a2a2a]">
        <div className="mx-auto max-w-6xl w-full px-6 py-6">
          <Link
            href="/"
            className="text-xs text-[#6a6a6a] hover:text-[#d4a84b] transition-colors tracking-wide uppercase"
          >
            ← 返回列表
          </Link>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-6xl w-full px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          <div className="w-full lg:w-[360px] shrink-0 mx-auto lg:mx-0 max-w-sm">
            <MoviePoster
              title={movie.title}
              genres={movie.genre}
              director={movie.director.name}
              year={movie.year}
            />
          </div>

          <div className="flex flex-col gap-8 flex-1 min-w-0">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h1 className="text-3xl lg:text-4xl font-serif font-bold text-[#f0ece4] leading-tight">
                  {movie.title}
                </h1>
                <p className="text-sm text-[#8a8a8a] mt-2">
                  {movie.director.name} · {movie.director.region}
                </p>
              </div>
              <div className="flex flex-col items-end shrink-0">
                <span className="text-3xl lg:text-4xl font-mono font-bold text-[#d4a84b] leading-none">
                  {movie.rating}
                </span>
                <span className="text-xs text-[#5a5a5a] mt-1">评分</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="text-xs text-[#f0ece4] bg-[#1a1a1a] border border-[#2a2a2a] px-3 py-1 rounded"
                >
                  {g}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#2a2a2a]">
              <div>
                <p className="text-xs text-[#6a6a6a] uppercase tracking-wider">
                  年份
                </p>
                <p className="text-sm text-[#f0ece4] mt-1 font-mono">
                  {movie.year}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6a6a6a] uppercase tracking-wider">
                  时长
                </p>
                <p className="text-sm text-[#f0ece4] mt-1 font-mono">
                  {movie.duration} 分钟
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6a6a6a] uppercase tracking-wider">
                  地区
                </p>
                <p className="text-sm text-[#f0ece4] mt-1">
                  {movie.region.join(' / ')}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xs text-[#6a6a6a] uppercase tracking-wider mb-3">
                剧情简介
              </h2>
              <p className="text-sm text-[#c0bcb4] leading-relaxed">
                {movie.summary}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
