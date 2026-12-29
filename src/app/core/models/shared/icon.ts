export interface IconDrawing {
  /** Path in the text colour, on a 24 by 24 grid. */
  base: string;
  /** Path in the accent colour. */
  accent?: string;
  /** Filled shape in the text colour, for a mark that has to read at a glance. */
  solid?: string;
}

export const ICONS = {
  home: { base: 'M4 11.5 12 5l8 6.5V20H4z', accent: 'M10 20v-5h4v5' },
  projects: { base: 'M3.5 6.5h6l2 2.5h9v10.5h-17z', accent: 'M3.5 13h17' },
  person: { base: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', accent: 'M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6' },
  briefcase: { base: 'M3.5 8h17v11h-17z', accent: 'M9 8V5h6v3M3.5 13h17' },
  sliders: { base: 'M4 7h9M17 7h3M4 17h3M11 17h9', accent: 'M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
  mail: { base: 'M3.5 6h17v12.5h-17z', accent: 'm4 7 8 6.5L20 7' },
  forward: { base: 'M5 12h14', accent: 'm13 6 6 6-6 6' },
  back: { base: 'M19 12H5', accent: 'm11 6-6 6 6 6' },
  up: { base: 'M12 19V5', accent: 'm6 11 6-6 6 6' },
  external: { base: 'M10 5H5v14h14v-5', accent: 'M14 4.5h5.5V10M19 5l-8 8' },
  code: { base: 'm8 7-5 5 5 5M16 7l5 5-5 5', accent: 'm13.5 5-3 14' },
  lock: { base: 'M6 11h12v9H6z', accent: 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3' },
  education: { base: 'm12 5 9.5 4.5L12 14 2.5 9.5z', accent: 'M6.5 11.5V16c3 2.5 8 2.5 11 0v-4.5' },
  cart: { base: 'M3 5h2.5l2 10h10l2-7H6.2', accent: 'M9 18a1.2 1.2 0 1 0 0 2.4A1.2 1.2 0 0 0 9 18zM16.5 18a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z' },
  pill: { base: 'm5.2 12.5 7.3-7.3a4.45 4.45 0 0 1 6.3 6.3l-7.3 7.3a4.45 4.45 0 0 1-6.3-6.3z', accent: 'm8.8 8.8 6.3 6.3' },
  checklist: { base: 'M10.5 6.5H20M10.5 12H20M10.5 17.5H20', accent: 'M3.5 6.5 5 8l2.5-3M3.5 12 5 13.5l2.5-3M3.5 17.5 5 19l2.5-3' },
  plate: { base: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', accent: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2.5 5v14M21.5 5v14' },
  clinic: { base: 'M5 4v5a4.5 4.5 0 0 0 9 0V4', accent: 'M9.5 13.5V16a4 4 0 0 0 8 0v-2.5M17.5 9.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
  direction: { base: 'M12 4v16M16 4v16M18.5 4H10a4 4 0 0 0 0 8h2', accent: 'M8.5 17H3M5.5 14.5 3 17l2.5 2.5' },
  box: { base: 'm12 3.5 8 4v9l-8 4-8-4v-9z', accent: 'm4 7.5 8 4 8-4M12 11.5v9' },
  branch: { base: 'M6 8v8M18 8c0 5.5-6 4-11 8', accent: 'M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
  tree: { base: 'M5 4v14h5M5 9.5h5', accent: 'M12 7h8v5h-8zM12 15.5h8v5h-8z' },
  cycle: { base: 'M19 9a7.5 7.5 0 0 0-13.5-1M5 15a7.5 7.5 0 0 0 13.5 1', accent: 'M5 4v4.5h4.5M19 20v-4.5h-4.5' },
  screen: { base: 'M3 5h18v11H3z', accent: 'M8 20h8M12 16v4' },
  flag: { base: 'M6 3.5v17', accent: 'M6 5h12l-2.5 4L18 13H6' },
  shield: { base: 'M12 3.5 19 6v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z', accent: 'm9 12 2 2 4-4' },
  signal: { base: 'M3 12h3.5L9 6l4.5 12L16 12', accent: 'M16 12h5' },
  stream: { base: 'M3 9c4-4 6 4 10 0s5 0 8-1', accent: 'M3 16c4-4 6 4 10 0s5 0 8-1' },
  form: { base: 'M5 4h14v16H5z', accent: 'M8 8.5h8M8 12.5h8M8 16.5h4' },
  plug: { base: 'M6 7.5h12V11a6 6 0 0 1-12 0z', accent: 'M8.5 3.5v4M15.5 3.5v4M12 17v3.5' },
  transfer: { base: 'M4 8h15M15.5 4.5 19 8l-3.5 3.5', accent: 'M20 16H5M8.5 12.5 5 16l3.5 3.5' },
  braces: { base: 'M9 4c-3 0-3 1.5-3 4s-.5 4-2.5 4c2 0 2.5 1.5 2.5 4s0 4 3 4M15 4c3 0 3 1.5 3 4s.5 4 2.5 4c-2 0-2.5 1.5-2.5 4s0 4-3 4', accent: 'M12 9v.1M12 15v.1' },
  server: { base: 'M4 4.5h16v6H4zM4 13.5h16v6H4z', accent: 'M7.5 7.5v.1M7.5 16.5v.1M11 7.5h5M11 16.5h5' },
  phone: { base: 'M7 3h10v18H7z', accent: 'M10.5 18h3' },
  window: { base: 'M3 5h18v14H3z', accent: 'M3 9.5h18M6 7.2v.1M9 7.2v.1' },
  database: { base: 'M12 4c4 0 7 1 7 2.5S16 9 12 9 5 8 5 6.5 8 4 12 4zM5 6.5v11C5 19 8 20 12 20s7-1 7-2.5v-11', accent: 'M5 12c0 1.5 3 2.5 7 2.5s7-1 7-2.5' },
  module: { base: 'm12 3 8 4.5v9L12 21l-8-4.5v-9z', accent: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z' },
  component: { base: 'm12 3 8 3-1.2 11L12 21l-6.8-4L4 6z', accent: 'm8.5 15.5 3.5-8.5 3.5 8.5M9.8 12.5h4.4' },
  types: { base: 'M4 4h16v16H4z', accent: 'M7 10.5h5M9.5 10.5v6M17 11c-2.5-1.2-4 .8-2 2.2s1.8 3.5-1 3' },
  markup: { base: 'm4.5 4 1.4 14.5L12 20.5l6.1-2L19.5 4z', accent: 'M15.5 8h-7l.3 3.5h6.4l-.4 3.8-2.8 1-2.8-1' },
  brush: { base: 'M20 4C14.5 6 10 9.5 8.5 13l2.5 2.5C14.5 14 18 9.5 20 4z', accent: 'M8.5 13C6 13 5 15 5 17c0 1.5-1 2.5-2 3 4 .5 8-.5 8-4.5' },
  grid: { base: 'M4 4h7v7H4zM13 13h7v7h-7z', accent: 'M13 4h7v7h-7zM4 13h7v7H4z' },
  wind: { base: 'M3 9h11a2.5 2.5 0 1 0-2.5-2.5', accent: 'M3 13h15a2.5 2.5 0 1 1-2.5 2.5M3 17h7.5a2 2 0 1 1-2 2' },
  send: { base: 'M20.5 3.5 3.5 10l7 3.5 3.5 7z', accent: 'm20.5 3.5-10 10' },
  devices: { base: 'M12 14H3V5h14v2', accent: 'M15 10h6v10h-6zM6 18h6' },
  sparkle: { base: 'M11 6c.7 4.3 2.7 6.3 7 7-4.3.7-6.3 2.7-7 7-.7-4.3-2.7-6.3-7-7 4.3-.7 6.3-2.7 7-7z', accent: 'M18.5 3v4M16.5 5h4' },
  puzzle: { base: 'M5 8h4a2.2 2.2 0 1 1 4.2 0H18v4a2.2 2.2 0 1 0 0 4.2V20H5z' },
  pin: { base: 'M12 21c-4-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2.5 6-6.5 11z', accent: 'M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z' },
  book: { base: 'M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z', accent: 'M5 17a3 3 0 0 1 3-3h11M9 8.5h6' },
  speech: { base: 'M4 5h16v11h-9l-4.5 4v-4H4z', accent: 'M8 9h8M8 12h5' },
  assistant: {
    base: 'M3.6 18.6 8.6 6.2l5 12.4M5.4 14.4h6.4M18.6 11.6v7',
    solid: 'M18.6 2.3C18.97 4.52 20.08 5.63 22.3 6C20.08 6.37 18.97 7.48 18.6 9.7C18.23 7.48 17.12 6.37 14.9 6C17.12 5.63 18.23 4.52 18.6 2.3z',
  },
  target: { base: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', accent: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12v.1' },
  scale: { base: 'M12 4v16M8 20h8M5 7h14', accent: 'm5 7-2.5 6h5zM19 7l-2.5 6h5z' },
  clock: { base: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', accent: 'M12 7.5V12l3 2' },
  idea: { base: 'M8.5 15c-2-1.5-3-3-3-5.5a6.5 6.5 0 0 1 13 0c0 2.5-1 4-3 5.5z', accent: 'M9 18h6M10.5 20.8h3' },
  growth: { base: 'M4 4v16h16', accent: 'm7 15 4-4 3 3 5.5-6.5' },
  layers: { base: 'M12 3.5 20.5 8 12 12.5 3.5 8z', accent: 'm3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5' },
  table: { base: 'M4 5h16v14H4z', accent: 'M4 10h16M4 14.5h16M10 10v9' },
  bolt: { base: 'M13 3 5 13.5h6L10 21l9-11h-6.5z' },
  link: { base: 'M10 14.5 14.5 10', accent: 'm11.5 7 2-2a3.9 3.9 0 0 1 5.5 5.5l-2 2M12.5 17l-2 2A3.9 3.9 0 0 1 5 13.5l2-2' },
  sun: {
    base: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
    accent: 'M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
  },
  moon: { base: 'M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z', accent: 'M17 4v4M15 6h4' },
  close: { base: 'M6 6 18 18', accent: 'M18 6 6 18' },
  enlarge: { base: 'M9 4.5H4.5V9M15 19.5h4.5V15', accent: 'M15 4.5h4.5V9M9 19.5H4.5V15' },
  download: { base: 'M4.5 15v4.5h15V15', accent: 'M12 4v11M7.5 11l4.5 4.5 4.5-4.5' },
  swim: { base: 'M17.5 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 14l5.5-3.5L7.5 7l4.5-2 4.5 7.5', accent: 'M3 17c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0' },
  lifebuoy: { base: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', accent: 'm6 6 3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5' },
  run: { base: 'M14.5 2.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 8.5 10.5 14l4 2.5-1 4.5M10.5 14l-2 3.5H4', accent: 'M6.5 11.5 9 8.5h4l2.5 3H19' },
  ball: { base: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', accent: 'm12 8.8 3 2.2-1.1 3.6h-3.8L9 11zM12 8.8V3.5M15 11l5.1-1.6M13.9 14.6 17 18.9M10.1 14.6 7 18.9M9 11 3.9 9.4' },
  dumbbell: { base: 'M5 7.5h3v9H5zM16 7.5h3v9h-3z', accent: 'M8 12h8M2.5 10v4M21.5 10v4' },
} satisfies Record<string, IconDrawing>;

export type IconName = keyof typeof ICONS;

/** These point along the line, so they turn around in Arabic. */
export const DIRECTIONAL_ICONS: readonly IconName[] = ['forward', 'back'];
