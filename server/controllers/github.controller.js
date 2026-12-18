const GITHUB_API_BASE = 'https://api.github.com';
const DEFAULT_USERNAME = 'bhuvanwarshe-cloud';
const CACHE_TTL_MS = 15 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;

const cache = new Map();

function sanitizeUsername(raw) {
  const candidate = (raw || DEFAULT_USERNAME).trim();
  return /^[a-zA-Z0-9-]{1,39}$/.test(candidate) ? candidate : null;
}

function summarizeEvent(ev) {
  const repoName = ev.repo?.name || '';
  const shortRepo = repoName.includes('/') ? repoName.split('/')[1] : repoName;
  const url = repoName ? `https://github.com/${repoName}` : 'https://github.com';

  let action = ev.type?.replace('Event', '') || 'Activity';
  if (ev.type === 'PushEvent') {
    const commitCount = ev.payload?.size || ev.payload?.commits?.length || 1;
    action = `Pushed ${commitCount} commit${commitCount > 1 ? 's' : ''}`;
  } else if (ev.type === 'CreateEvent') {
    action = `Created ${ev.payload?.ref_type || 'repository'}`;
  } else if (ev.type === 'PullRequestEvent') {
    action = `${ev.payload?.action || 'Updated'} pull request`;
  } else if (ev.type === 'IssuesEvent') {
    action = `${ev.payload?.action || 'Updated'} issue`;
  } else if (ev.type === 'WatchEvent') {
    action = 'Starred repository';
  }

  return {
    id: ev.id,
    type: ev.type,
    action,
    repo: shortRepo,
    fullRepo: repoName,
    url,
    createdAt: ev.created_at,
  };
}

function normalizeGitHubData(user, repos, events) {
  const ownRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
  const allRepos = Array.isArray(repos) ? repos : [];

  const languageCounts = {};
  ownRepos.forEach((repo) => {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  });

  const topLanguages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count }));

  const totalStars = allRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  const recentRepos = [...ownRepos]
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 4)
    .map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description || null,
      language: r.language || null,
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      updatedAt: r.pushed_at,
      url: r.html_url,
      homepage: r.homepage || null,
    }));

  const recentEvents = Array.isArray(events)
    ? events.slice(0, 6).map(summarizeEvent)
    : [];

  return {
    username: user.login,
    name: user.name || user.login,
    avatar: user.avatar_url || null,
    profileUrl: user.html_url || `https://github.com/${encodeURIComponent(user.login)}`,
    bio: user.bio || null,
    publicRepos: user.public_repos ?? ownRepos.length,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    totalStars,
    topLanguages,
    recentRepos,
    recentEvents,
    createdAt: user.created_at || null,
    fetchedAt: new Date().toISOString(),
  };
}

export async function getGitHubProfile(req, res) {
  const username = sanitizeUsername(req.query.username || req.params.username);
  if (!username) {
    return res.status(400).json({
      success: false,
      message: 'Invalid GitHub username format.',
    });
  }

  const cached = cache.get(username.toLowerCase());
  if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS) {
    return res.status(200).json({
      success: true,
      cached: true,
      data: cached.data,
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'BhuvanPortfolioTelemetry',
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };

  try {
    const encoded = encodeURIComponent(username);
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`${GITHUB_API_BASE}/users/${encoded}`, { signal: controller.signal, headers }),
      fetch(`${GITHUB_API_BASE}/users/${encoded}/repos?sort=pushed&per_page=100`, {
        signal: controller.signal,
        headers,
      }),
      fetch(`${GITHUB_API_BASE}/users/${encoded}/events/public?per_page=15`, {
        signal: controller.signal,
        headers,
      }),
    ]);

    if (userRes.status === 404) {
      return res.status(404).json({
        success: false,
        message: `GitHub profile "${username}" not found.`,
      });
    }

    if (!userRes.ok) {
      throw new Error(`GitHub upstream returned HTTP ${userRes.status}`);
    }

    const userJson = await userRes.json();
    const reposJson = reposRes.ok ? await reposRes.json() : [];
    const eventsJson = eventsRes.ok ? await eventsRes.json() : [];

    const normalized = normalizeGitHubData(userJson, reposJson, eventsJson);

    cache.set(username.toLowerCase(), {
      cachedAt: Date.now(),
      data: normalized,
    });

    return res.status(200).json({
      success: true,
      cached: false,
      data: normalized,
    });
  } catch (err) {
    console.error('[GitHub] Failed to fetch profile:', err.message);
    if (cached) {
      return res.status(200).json({
        success: true,
        cached: true,
        stale: true,
        data: cached.data,
      });
    }
    return res.status(502).json({
      success: false,
      message: 'Unable to retrieve live GitHub activity at the moment.',
    });
  } finally {
    clearTimeout(timer);
  }
}
