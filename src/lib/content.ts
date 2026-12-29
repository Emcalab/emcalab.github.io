import { getCollection, type CollectionEntry } from 'astro:content';

export type AppEntry = CollectionEntry<'apps'>;
export type ReleaseEntry = CollectionEntry<'releases'>;
export type NoticeEntry = CollectionEntry<'notices'>;

export interface FeedItem {
  id: string;
  kind: 'release' | 'notice';
  app: string;
  appLabel: string;
  badge: string;
  version?: string;
  title: string;
  summary: string;
  date: Date;
  href: string;
  pinned?: boolean;
}

export function formatDateKo(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function getReleaseVersionSlug(release: ReleaseEntry): string {
  return release.data.version.toLowerCase().replace(/[^a-z0-9.-]+/g, '-');
}

export async function getAllAppsSorted(): Promise<AppEntry[]> {
  const apps = await getCollection('apps');
  return apps.sort((a, b) => a.data.order - b.data.order);
}

export async function getReleasesForApp(appSlug: string): Promise<ReleaseEntry[]> {
  const allReleases = await getCollection('releases');
  return allReleases
    .filter((entry) => entry.data.app === appSlug)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getLatestReleaseForApp(appSlug: string): Promise<ReleaseEntry | undefined> {
  const releases = await getReleasesForApp(appSlug);
  return releases[0];
}

export async function getUnifiedFeed(): Promise<FeedItem[]> {
  const [releases, notices] = await Promise.all([
    getCollection('releases'),
    getCollection('notices'),
  ]);

  const releaseItems: FeedItem[] = releases.map((r) => ({
    id: `release-${r.id}`,
    kind: 'release',
    app: r.data.app,
    appLabel: r.data.appName,
    badge: r.data.channelLabel,
    version: r.data.version,
    title: r.data.title,
    summary: r.data.summary,
    date: r.data.date,
    href: `/apps/${r.data.app}/releases/${getReleaseVersionSlug(r)}/`,
    pinned: false,
  }));

  const noticeItems: FeedItem[] = notices.map((n) => ({
    id: `notice-${n.id}`,
    kind: 'notice',
    app: n.data.app,
    appLabel: n.data.appLabel,
    badge: n.data.type === 'policy' ? '정책 안내' : n.data.type === 'update' ? '업데이트' : '공지',
    title: n.data.title,
    summary: n.data.summary,
    date: n.data.date,
    href: `/notices/${n.id}/`,
    pinned: n.data.pinned,
  }));

  return [...noticeItems, ...releaseItems].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) {
      return a.pinned ? -1 : 1;
    }
    return b.date.getTime() - a.date.getTime();
  });
}
