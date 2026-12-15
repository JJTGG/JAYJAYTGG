import type { Metadata } from "next";
import ScrollReveal from "../components/ScrollReveal";

const username = "JJTGG";
const pageTitle = "GitHub Activity";
const pageDescription =
  "A periodically refreshed record of GitHub contributions and recent public development activity by JAYJAYTGG.";
const pageUrl = "https://jayjaytgg.vercel.app/activity";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: "GitHub Activity — JAYJAYTGG",
    description: pageDescription,
    siteName: "JAYJAYTGG"
  },
  twitter: {
    card: "summary",
    title: "GitHub Activity — JAYJAYTGG",
    description: pageDescription
  }
};

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ContributionResponse = {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
};

type GitHubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload: Record<string, unknown>;
};

async function getContributionCalendar(): Promise<ContributionResponse | null> {
  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/" + username + "?y=last",
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 21600 }
      }
    );

    if (!response.ok) return null;
    return (await response.json()) as ContributionResponse;
  } catch {
    return null;
  }
}

async function getRecentPublicEvents(): Promise<GitHubEvent[]> {
  try {
    const response = await fetch(
      "https://api.github.com/users/" + username + "/events/public?per_page=100",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2026-03-10"
        },
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) return [];
    const data = (await response.json()) as GitHubEvent[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function formatDate(date: string, options?: Intl.DateTimeFormatOptions) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
    ...options
  });
}

function getActivityDescription(event: GitHubEvent) {
  const repoUrl = "https://github.com/" + event.repo.name;
  const payload = event.payload;
  const action = typeof payload.action === "string" ? payload.action : "";
  const pullRequest = payload.pull_request as
    | { html_url?: string; title?: string; number?: number }
    | undefined;
  const issue = payload.issue as
    | { html_url?: string; title?: string; number?: number }
    | undefined;
  const release = payload.release as
    | { html_url?: string; name?: string; tag_name?: string }
    | undefined;
  const head = typeof payload.head === "string" ? payload.head : "";
  const commitCount = Array.isArray(payload.commits) ? payload.commits.length : 1;
  const ref = typeof payload.ref === "string" ? payload.ref : "";
  const refType = typeof payload.ref_type === "string" ? payload.ref_type : "";

  switch (event.type) {
    case "PushEvent":
      return {
        title: "Pushed code",
        detail:
          String(commitCount) +
          (commitCount === 1 ? " commit" : " commits") +
          (ref ? " to " + ref.replace("refs/heads/", "") : ""),
        url: head ? repoUrl + "/commit/" + head : repoUrl
      };
    case "PullRequestEvent":
      return {
        title: "Pull request " + (action || "updated"),
        detail: pullRequest?.title || "Pull request activity",
        url: pullRequest?.html_url || repoUrl
      };
    case "PullRequestReviewEvent":
      return {
        title: "Reviewed a pull request",
        detail: pullRequest?.title || "Pull request review",
        url: pullRequest?.html_url || repoUrl
      };
    case "IssuesEvent":
      return {
        title: "Issue " + (action || "updated"),
        detail: issue?.title || "Issue activity",
        url: issue?.html_url || repoUrl
      };
    case "IssueCommentEvent":
      return {
        title: "Commented on an issue",
        detail: issue?.title || "Issue discussion",
        url: issue?.html_url || repoUrl
      };
    case "CreateEvent":
      return {
        title: "Created " + (refType || "a repository resource"),
        detail: ref || event.repo.name,
        url: repoUrl
      };
    case "ReleaseEvent":
      return {
        title: "Published a release",
        detail: release?.name || release?.tag_name || event.repo.name,
        url: release?.html_url || repoUrl
      };
    case "ForkEvent":
      return {
        title: "Forked a repository",
        detail: event.repo.name,
        url: repoUrl
      };
    case "PublicEvent":
      return {
        title: "Made a repository public",
        detail: event.repo.name,
        url: repoUrl
      };
    default:
      return null;
  }
}

function ContributionGrid({ days }: { days: ContributionDay[] }) {
  if (days.length === 0) {
    return (
      <p className="py-8 text-sm text-[var(--muted)]">
        Contribution calendar data is temporarily unavailable.
      </p>
    );
  }

  const firstDay = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const cells: Array<ContributionDay | null> = [
    ...Array.from({ length: firstDay }, () => null),
    ...days
  ];
  const trailing = (7 - (cells.length % 7)) % 7;
  cells.push(...Array.from({ length: trailing }, () => null));

  return (
    <div className="overflow-x-auto pb-2" aria-label="Daily GitHub contribution calendar">
      <div className="grid w-max grid-flow-col grid-rows-7 gap-1.5">
        {cells.map((day, index) => {
          if (!day) {
            return <span key={"empty-" + index} aria-hidden="true" className="h-3 w-3" />;
          }

          const label =
            formatDate(day.date, { weekday: "long" }) +
            ": " +
            day.count +
            (day.count === 1 ? " contribution" : " contributions");

          return (
            <span
              key={day.date}
              title={label}
              aria-label={label}
              className="h-3 w-3 rounded-[2px] ring-1 ring-inset ring-[var(--line)]"
              style={{
                backgroundColor:
                  day.level === 0 ? "var(--line)" : "var(--accent)",
                opacity: day.level === 0 ? 0.55 : 0.18 + day.level * 0.2
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default async function ActivityPage() {
  const [calendar, events] = await Promise.all([
    getContributionCalendar(),
    getRecentPublicEvents()
  ]);

  const days = calendar?.contributions ?? [];
  const total =
    calendar?.total?.lastYear ??
    Object.values(calendar?.total ?? {}).reduce((sum, value) => sum + value, 0);
  const activeDays = days.filter((day) => day.count > 0).length;
  const busiestDay = days.reduce<ContributionDay | null>(
    (best, day) => (!best || day.count > best.count ? day : best),
    null
  );
  const activity = events
    .map((event) => ({ event, description: getActivityDescription(event) }))
    .filter(
      (
        item
      ): item is {
        event: GitHubEvent;
        description: { title: string; detail: string; url: string };
      } => item.description !== null
    )
    .slice(0, 12);

  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              GitHub / Activity
            </p>
            <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.55fr)] md:items-end md:gap-12">
              <div>
                <h1 className="max-w-4xl text-[clamp(3.2rem,8vw,6.8rem)] font-semibold leading-[0.93] tracking-[-0.075em]">
                  Consistent work. Visible progress.
                </h1>
                <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                  A rolling record of contributions and recent public
                  development activity across GitHub. The calendar follows
                  the contribution graph on my public profile.
                </p>
              </div>
              <aside className="border-l border-[var(--line)] pl-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  GitHub account
                </p>
                <a
                  href="https://github.com/JJTGG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xl font-semibold tracking-[-0.04em] text-[var(--accent)] hover:underline"
                >
                  @JJTGG <span aria-hidden="true">↗</span>
                </a>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Calendar refreshes about every six hours.
                </p>
              </aside>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section aria-labelledby="calendar-heading">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-14 sm:py-18 lg:py-20">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Contribution calendar / Last 12 months
                </p>
                <h2
                  id="calendar-heading"
                  className="mt-3 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
                >
                  {typeof total === "number"
                    ? total.toLocaleString("en-US") + " contributions"
                    : "Contribution history"}
                </h2>
              </div>
              <a
                href="https://github.com/JJTGG"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--accent)] hover:underline"
              >
                View GitHub profile <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="mt-7 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6">
              <ContributionGrid days={days} />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--muted)]">
                <span>Daily contributions shown by activity level</span>
                <div className="flex items-center gap-2" aria-label="Contribution intensity legend">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      aria-hidden="true"
                      className="h-3 w-3 rounded-[2px] ring-1 ring-inset ring-[var(--line)]"
                      style={{
                        backgroundColor:
                          level === 0 ? "var(--line)" : "var(--accent)",
                        opacity: level === 0 ? 0.55 : 0.18 + level * 0.2
                      }}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="border-t border-[var(--line)] pt-4">
                <p className="text-xs text-[var(--muted)]">Contributions</p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-[-0.05em]">
                  {typeof total === "number" ? total.toLocaleString("en-US") : "—"}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">Rolling 12-month total</p>
              </div>
              <div className="border-t border-[var(--line)] pt-4">
                <p className="text-xs text-[var(--muted)]">Active days</p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-[-0.05em]">
                  {activeDays.toLocaleString("en-US")}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">Days with at least one contribution</p>
              </div>
              <div className="border-t border-[var(--line)] pt-4">
                <p className="text-xs text-[var(--muted)]">Most active day</p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-[-0.05em]">
                  {busiestDay ? busiestDay.count.toLocaleString("en-US") : "—"}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {busiestDay ? formatDate(busiestDay.date) : "No calendar data"}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]" aria-labelledby="recent-activity-heading">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-14 sm:py-18 lg:py-20">
          <ScrollReveal>
            <div className="grid gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:gap-14">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Public event feed
                </p>
                <h2
                  id="recent-activity-heading"
                  className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
                >
                  Recent activity.
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  Selected public pushes, pull requests, reviews, issues,
                  releases and repository events.
                </p>
                <p className="mt-4 text-xs leading-6 text-[var(--muted)]">
                  GitHub retains public event data for a limited period and
                  may delay updates. This feed is not a complete activity
                  archive.
                </p>
              </div>

              <div className="border-t border-[var(--line)]">
                {activity.length > 0 ? (
                  <ol className="divide-y divide-[var(--line)]">
                    {activity.map(({ event, description }) => (
                      <li key={event.id} className="py-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <p className="text-sm font-semibold">{description.title}</p>
                          <time
                            dateTime={event.created_at}
                            className="font-mono text-[11px] text-[var(--muted)]"
                          >
                            {formatDate(event.created_at)}
                          </time>
                        </div>
                        <p className="mt-2 break-words text-sm leading-6 text-[var(--muted)]">
                          {description.detail}
                        </p>
                        <a
                          href={description.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex min-h-8 items-center gap-2 text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          {event.repo.name} <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="py-8 text-sm leading-7 text-[var(--muted)]">
                    Recent public events are temporarily unavailable. The
                    contribution calendar and GitHub profile remain available
                    independently.
                  </p>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-10 sm:py-12">
          <p className="max-w-3xl text-xs leading-6 text-[var(--muted)]">
            Data scope: the calendar reflects the contribution graph visible
            on the public GitHub profile. The event list contains public events
            only. Private repository names, code, and activity details are not
            displayed here. Calendar data is supplied by the community
            GitHub Contributions API; recent events come from GitHub&apos;s
            public events endpoint.
          </p>
        </div>
      </section>
    </main>
  );
}
