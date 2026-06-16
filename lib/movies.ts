import moviesData from '@/movies.json';

export interface Movie {
  title: string;
  director: { name: string; region: string };
  year: number;
  genre: string[];
  rating: number;
  duration: number;
  region: string[];
  summary: string;
}

export function getAllMovies(): Movie[] {
  return (moviesData as { movies: Movie[] }).movies;
}

export function getMovieByTitle(title: string): Movie | undefined {
  return getAllMovies().find(m => m.title === title);
}

export function searchMovies(query: string): Movie[] {
  if (!query.trim()) return getAllMovies();
  const q = query.toLowerCase();
  return getAllMovies().filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.name.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q))
  );
}

export function getSlug(title: string): string {
  return encodeURIComponent(title);
}
