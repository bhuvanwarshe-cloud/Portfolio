const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';
const DEFAULT_USERNAME = 'Bhuvan-warshe';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const REQUEST_TIMEOUT_MS = 8000;

const cache = new Map();

const LEETCODE_PROFILE_QUERY = `
  query getUserProfile($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        realName
        userAvatar
        ranking
      }
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      userCalendar {
        streak
        totalActiveDays
      }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      totalParticipants
      topPercentage
    }
    recentAcSubmissionList(username: $username, limit: 5) {
      id
      title
      titleSlug
      timestamp
    }
  }
`;

function sanitizeUsername(raw) {
  const candidate = (raw || DEFAULT_USERNAME).trim();
  if (!/^[a-zA-Z0-9_-]{1,30}$/.test(candidate)) {
    return null;
  }
  return candidate;
}

function normalizeLeetCodeData(payload) {
  const user = payload?.matchedUser;
  if (!user) return null;

  const findCount = (list, diff) =>
    list?.find((item) => item.difficulty === diff)?.count ?? 0;
  const findSubmissions = (list, diff) =>
    list?.find((item) => item.difficulty === diff)?.submissions ?? 0;

  const acList = user.submitStats?.acSubmissionNum || [];
  const totalSubList = user.submitStats?.totalSubmissionNum || [];
  const allQuestions = payload.allQuestionsCount || [];

  const totalSolved = findCount(acList, 'All');
  const easySolved = findCount(acList, 'Easy');
  const mediumSolved = findCount(acList, 'Medium');
  const hardSolved = findCount(acList, 'Hard');

  const acSubmissions = findSubmissions(acList, 'All');
  const totalSubmissions = findSubmissions(totalSubList, 'All');
  const acceptanceRate =
    totalSubmissions > 0
      ? Number(((acSubmissions / totalSubmissions) * 100).toFixed(1))
      : null;

  const contest = payload.userContestRanking;

  return {
    username: user.username,
    profileUrl: `https://leetcode.com/u/${encodeURIComponent(user.username)}/`,
    realName: user.profile?.realName || user.username,
    avatar: user.profile?.userAvatar || null,
    ranking: user.profile?.ranking ?? null,
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalQuestions: {
      all: findCount(allQuestions, 'All'),
      easy: findCount(allQuestions, 'Easy'),
      medium: findCount(allQuestions, 'Medium'),
      hard: findCount(allQuestions, 'Hard'),
    },
    acceptanceRate,
    streak: user.userCalendar?.streak ?? null,
    totalActiveDays: user.userCalendar?.totalActiveDays ?? null,
    contestRating: contest?.rating ? Math.round(contest.rating) : null,
    contestsAttended: contest?.attendedContestsCount ?? 0,
    contestTopPercentage: contest?.topPercentage
      ? Number(contest.topPercentage.toFixed(1))
      : null,
    recentSubmissions: (payload.recentAcSubmissionList || []).map((item) => ({
      id: item.id,
      title: item.title,
      titleSlug: item.titleSlug,
      url: `https://leetcode.com/problems/${item.titleSlug}/`,
      timestamp: Number(item.timestamp) * 1000,
    })),
    fetchedAt: new Date().toISOString(),
  };
}

export async function getLeetCodeProfile(req, res) {
  const username = sanitizeUsername(req.query.username || req.params.username);
  if (!username) {
    return res.status(400).json({
      success: false,
      message: 'Invalid LeetCode username format.',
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

  try {
    const response = await fetch(LEETCODE_GRAPHQL_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        Referer: 'https://leetcode.com',
      },
      body: JSON.stringify({
        query: LEETCODE_PROFILE_QUERY,
        variables: { username },
      }),
    });

    if (!response.ok) {
      throw new Error(`LeetCode upstream returned HTTP ${response.status}`);
    }

    const json = await response.json();
    if (json.errors?.length) {
      throw new Error(json.errors[0].message || 'LeetCode GraphQL error');
    }

    const normalized = normalizeLeetCodeData(json.data);
    if (!normalized) {
      return res.status(404).json({
        success: false,
        message: `LeetCode profile "${username}" not found.`,
      });
    }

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
    console.error('[LeetCode] Failed to fetch profile:', err.message);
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
      message: 'Unable to retrieve live LeetCode statistics at the moment.',
    });
  } finally {
    clearTimeout(timer);
  }
}
