import { GitHubRepoMeta, PROFILE } from '../data/portfolioData';

interface GitHubApiRepo {
  id: number;
  name: string;
  stargazers_count?: number;
  updated_at?: string;
  pushed_at?: string;
  language?: string | null;
  html_url?: string;
}

/**
 * Fetches public GitHub repository metadata for Rugved's account and returns
 * a deduplicated map keyed by lowercase repository name. Silently falls back
 * to an empty map if rate-limited or offline.
 */
export async function fetchGitHubRepoMap(): Promise<Record<string, GitHubRepoMeta>> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(PROFILE.githubUsername)}/repos?per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );

    if (!response.ok) {
      return {};
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return {};
    }

    const seenIds = new Set<number>();
    const map: Record<string, GitHubRepoMeta> = {};

    for (const raw of data as GitHubApiRepo[]) {
      if (!raw || typeof raw.id !== 'number' || typeof raw.name !== 'string') {
        continue;
      }
      if (seenIds.has(raw.id)) {
        continue;
      }
      seenIds.add(raw.id);

      const key = raw.name.trim().toLowerCase();
      map[key] = {
        name: raw.name,
        stargazersCount: typeof raw.stargazers_count === 'number' ? raw.stargazers_count : 0,
        updatedAt: raw.pushed_at || raw.updated_at || '',
        language: raw.language || null,
        htmlUrl: raw.html_url || PROFILE.githubUrl,
      };
    }

    return map;
  } catch {
    return {};
  }
}

export function formatShortDate(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}
