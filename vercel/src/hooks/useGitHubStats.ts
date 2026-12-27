import { useEffect, useState } from 'react';

export interface GitHubRepoStats {
  stars: number;
  forks: number;
  language: string | null;
  pushedAt: string;
}

type StatsMap = Record<string, GitHubRepoStats>;

const CACHE_KEY = 'hk_gh_repo_stats_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

function extractRepoKey(githubUrl?: string): string | null {
  if (!githubUrl) return null;
  const match = githubUrl.match(/github\.com\/[^/]+\/([^/?#]+)/i);
  return match ? match[1].toLowerCase() : null;
}

export function formatRelativeDate(iso: string): string {
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) return '';
  const diffDays = Math.floor((Date.now() - time) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'today';
  if (diffDays === 1) return '1d ago';
  if (diffDays < 30) return `${diffDays}d ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths}mo ago`;
  return `${Math.floor(diffMonths / 12)}y ago`;
}

export function useGitHubStats(username = 'krhrishabh14') {
  const [stats, setStats] = useState<StatsMap>({});

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { savedAt: number; data: StatsMap };
          if (Date.now() - cached.savedAt < CACHE_TTL_MS && cached.data) {
            if (!cancelled) setStats(cached.data);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (!res.ok) return;
        const repos = (await res.json()) as Array<{
          name: string;
          stargazers_count: number;
          forks_count: number;
          language: string | null;
          pushed_at: string;
        }>;
        if (!Array.isArray(repos)) return;

        const map: StatsMap = {};
        for (const repo of repos) {
          map[repo.name.toLowerCase()] = {
            stars: repo.stargazers_count ?? 0,
            forks: repo.forks_count ?? 0,
            language: repo.language ?? null,
            pushedAt: repo.pushed_at ?? '',
          };
        }

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ savedAt: Date.now(), data: map })
          );
        } catch {
          // Ignore quota errors
        }

        if (!cancelled) setStats(map);
      } catch {
        // Offline or rate-limited — silently omit live stats
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  const getRepoStats = (githubUrl?: string): GitHubRepoStats | null => {
    const key = extractRepoKey(githubUrl);
    return key ? stats[key] || null : null;
  };

  return { getRepoStats };
}
