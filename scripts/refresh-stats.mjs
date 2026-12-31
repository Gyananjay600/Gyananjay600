// Run with the GitHub CLI signed in, or set GH_TOKEN in GitHub Actions.
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const query = `query($after: String) {
  user(login: "Gyananjay600") {
    followers { totalCount }
    repositories(first: 100, after: $after, privacy: PUBLIC, ownerAffiliations: OWNER, isFork: false) {
      pageInfo { hasNextPage endCursor }
      nodes { stargazerCount languages(first: 100) { edges { size node { name } } } }
    }
    contributionsCollection {
      totalCommitContributions
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
  }
}`
const bytes = { Java: 0, JavaScript: 0, Python: 0 }
let cursor, user, repos = 0, stars = 0
do {
  const args = ['api', 'graphql', '-f', 'query=' + query]
  if (cursor) args.push('-f', 'after=' + cursor)
  user = JSON.parse(execFileSync('gh', args, { encoding: 'utf8' })).data.user
  for (const repo of user.repositories.nodes) {
    repos++
    stars += repo.stargazerCount
    for (const { node, size } of repo.languages.edges) {
      if (Object.hasOwn(bytes, node.name)) bytes[node.name] += size
    }
  }
  const page = user.repositories.pageInfo
  cursor = page.hasNextPage && page.endCursor
} while (cursor)

const { contributionCalendar, totalCommitContributions } = user.contributionsCollection
const days = contributionCalendar.weeks.flatMap(week => week.contributionDays)
const counts = days.map(day => day.contributionCount)
if (!repos || !Object.values(bytes).some(Boolean) || days.length < 365 ||
    counts.reduce((a,b) => a+b, 0) !== contributionCalendar.totalContributions) {
  throw Error('Incomplete GitHub data. Keeping the previous snapshot.')
}
const snapshot = {
  repos, stars, followers: user.followers.totalCount, commits: totalCommitContributions,
  bytes, start: days[0].date, counts
}
writeFileSync(new URL('../assets/activity.json', import.meta.url), JSON.stringify(snapshot) + '\n')

