export const PROJECTS = [
  {
    id: 'flip-radar',
    name: 'Flip Radar',
    url: 'https://flip-radar.sedprc.workers.dev',
    displayUrl: 'flip-radar.sedprc.workers.dev',
    createdAt: '2026-12-23',
    dateLabel: '23 DEC 2026',
    description:
      'Real-time Auction House snipe radar for WoW Classic Forever EU. Runs 7 TradeSkillMaster-inspired gates over live Undermine Exchange order books (dual-anchor check, sharp gap detection, anti-crash guard, ilvl filter, and synced Ignore List) 24/7 on Cloudflare Workers + KV.',
    screenshot: './screenshots/flip-radar.png',
    screenshotAlt: 'Live screenshot of the Flip Radar dashboard in flat violet style',
    tags: ['Cloudflare Workers', 'KV + Cron 24/7', 'TSM Sniper', 'Zero Deps'],
  },
];
