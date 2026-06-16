const genreGradients: Record<string, [string, string]> = {
  '剧情': ['#2d1b00', '#1a1a1a'],
  '喜剧': ['#3d2e00', '#1a1a1a'],
  '爱情': ['#3d0a1e', '#1a1a1a'],
  '科幻': ['#0a1e3d', '#1a1a1a'],
  '动作': ['#3d0a0a', '#1a1a1a'],
  '动画': ['#0a3d2e', '#1a1a1a'],
  '奇幻': ['#2e0a3d', '#1a1a1a'],
  '犯罪': ['#1e1e1e', '#0a0a0a'],
  '悬疑': ['#0a1e2e', '#1a1a1a'],
  '战争': ['#2e2e0a', '#1a1a1a'],
  '历史': ['#2e1e0a', '#1a1a1a'],
  '冒险': ['#0a2e1e', '#1a1a1a'],
  '家庭': ['#2e1e1e', '#1a1a1a'],
  '传记': ['#1e1e2e', '#1a1a1a'],
  '音乐': ['#2e0a2e', '#1a1a1a'],
  '惊悚': ['#1e0a0a', '#0a0a0a'],
  '歌舞': ['#2e1e2e', '#1a1a1a'],
};

function getGradient(genres: string[]): [string, string] {
  for (const g of genres) {
    const grad = genreGradients[g];
    if (grad) return grad;
  }
  return ['#1a1a2e', '#0f0f0f'];
}

function getGenreIcon(genre: string): string {
  const icons: Record<string, string> = {
    '剧情': '🎭',
    '喜剧': '😂',
    '爱情': '❤️',
    '科幻': '🚀',
    '动作': '💥',
    '动画': '✨',
    '奇幻': '🔮',
    '犯罪': '🔫',
    '悬疑': '🔍',
    '战争': '⚔️',
    '历史': '📜',
    '冒险': '🏔️',
    '家庭': '👨‍👩‍👧‍👦',
    '传记': '📖',
    '音乐': '🎵',
    '惊悚': '😱',
    '歌舞': '💃',
    '恐怖': '👻',
  };
  return icons[genre] || '🎬';
}

interface Props {
  title: string;
  genres: string[];
  director: string;
  year: number;
}

export function MoviePoster({ title, genres, director, year }: Props) {
  const [topColor, bottomColor] = getGradient(genres);
  const icon = getGenreIcon(genres[0] || '电影');

  const lines = title.split('').reduce<string[]>((acc, char, i) => {
    const idx = Math.floor(i / 3);
    if (!acc[idx]) acc[idx] = '';
    acc[idx] += char;
    return acc;
  }, []);

  return (
    <svg
      viewBox="0 0 400 600"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[400px] rounded-lg shadow-2xl"
      role="img"
      aria-label={`${title} 海报`}
    >
      <defs>
        <linearGradient id="poster-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="100%" stopColor={bottomColor} />
        </linearGradient>
        <linearGradient id="poster-overlay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(0,0,0,0)" />
          <stop offset="60%" stopColor="rgba(0,0,0,0.6)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.85)" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill="url(#poster-bg)" />

      <rect width="400" height="600" fill="url(#poster-overlay)" />

      <rect
        x="12"
        y="12"
        width="376"
        height="576"
        fill="none"
        stroke="rgba(212, 168, 75, 0.3)"
        strokeWidth="1"
      />

      <rect
        x="16"
        y="16"
        width="368"
        height="568"
        fill="none"
        stroke="rgba(212, 168, 75, 0.15)"
        strokeWidth="0.5"
      />

      <text
        x="200"
        y="130"
        textAnchor="middle"
        fontSize="36"
        fill="rgba(212, 168, 75, 0.15)"
        fontFamily="Georgia, serif"
        fontWeight="bold"
        letterSpacing="12"
      >
        CINEMA
      </text>

      <text
        x="200"
        y="160"
        textAnchor="middle"
        fontSize="14"
        fill="rgba(212, 168, 75, 0.12)"
        fontFamily="monospace"
        letterSpacing="8"
      >
        CLASSIC
      </text>

      <text
        x="200"
        y="300"
        textAnchor="middle"
        fontSize="60"
        fill="rgba(240, 236, 228, 0.08)"
        fontFamily="Georgia, serif"
        fontWeight="bold"
      >
        {icon}
      </text>

      <text
        x="200"
        y="440"
        textAnchor="middle"
        fontSize="52"
        fill="#f0ece4"
        fontFamily="Georgia, 'Microsoft YaHei', serif"
        fontWeight="bold"
        letterSpacing="4"
      >
        {title.length <= 4 ? title : title.slice(0, 4)}
      </text>

      {title.length > 4 && (
        <text
          x="200"
          y="500"
          textAnchor="middle"
          fontSize="40"
          fill="#f0ece4"
          fontFamily="Georgia, 'Microsoft YaHei', serif"
          fontWeight="bold"
          letterSpacing="4"
        >
          {title.slice(4, 8)}
        </text>
      )}

      <text
        x="200"
        y="555"
        textAnchor="middle"
        fontSize="11"
        fill="#8a8a8a"
        fontFamily="monospace"
        letterSpacing="3"
      >
        {year} · {director}
      </text>
    </svg>
  );
}
