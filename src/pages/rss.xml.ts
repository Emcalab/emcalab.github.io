import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getUnifiedFeed } from '../lib/content';

export const GET: APIRoute = async (context) => {
  const feed = await getUnifiedFeed();
  return rss({
    title: 'EmcaLab 배포 공지 & 릴리즈 노트',
    description: 'EmcaLab 모바일 앱(PeakShot) 및 macOS 소프트웨어(Dasfolio)의 신규 버전 배포 공지와 업데이트 노트입니다.',
    site: context.site ?? 'https://emcalab.github.io',
    customData: '<language>ko-kr</language>',
    items: feed.map((item) => ({
      title: `[${item.appLabel}${item.version ? ` ${item.version}` : ''}] ${item.title}`,
      pubDate: item.date,
      description: item.summary,
      link: item.href,
    })),
  });
};
