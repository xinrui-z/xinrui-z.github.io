/*
 * Everything personal lives here. Edit freely; the page redraws itself from this file.
 */
window.SITE = {
  name: 'Xinrui Zhou',
  github: 'xinrui-z',
  updated: 'Dec 2026', // shown on the Now box and in the footer

  // Footer and contact. Leave a value empty to hide it.
  links: {
    email: 'xinruizhou2002@gmail.com',
    linkedin: '',
    x: 'https://x.com/XinruiZh',
  },

  // The Visitors page, backed by the visit counter (a Cloudflare Worker; code in ../counter).
  // Leave `endpoint` empty to show made-up sample data instead, with nothing sent anywhere.
  visitors: {
    endpoint: 'https://visit-counter.free-llm-status.workers.dev',
  },

  // The sky over the front page shows the weather here right now, from Open-Meteo (free, no key).
  // Each visitor's browser asks for it, sending only these city-level coordinates.
  // Moved? Change this. Remove it to turn the sky off. Preview any sky with ?weather=rain
  // (or drizzle, heavy-rain, snow, heavy-snow, storm, fog, cloudy, overcast, clear-night).
  weather: { place: 'Shanghai', lat: 31.23, lon: 121.47 },

  // The Now box on the front page: [label, text]. Refresh it every month or two.
  now: [
    ['Reading', 'Meditations, by Marcus Aurelius'],
    ['Baking', 'Working on a low-fat, high-protein sandwich loaf'],
    ['Riding', 'Aiming for 20.27 km (12.6 mi) on New Year’s Eve to ring in 2027'],
    ['Thinking', 'Figuring out who I am and what I really want'],
  ],

  // Festivals and solar terms. On one of these days (in `timeZone`, where I am) the Now box gets a
  // "Today" line, and the little me on the timeline carries `hold`, one of `walker.props` below.
  // Every other day, nothing changes. Preview any day with ?day=2026-12-22.
  // - `sun`: a solar term, by the sun's longitude in degrees (270 = winter solstice). Worked out each
  //   year by the page, so it never needs updating.
  // - `on`: dates, as 'YYYY-MM-DD', or 'MM-DD' for every year. Lunar festivals move from year to year:
  //   add next year's dates each December. (Browsers can reckon the lunar calendar themselves, but
  //   they get it a day wrong when a new moon falls near midnight, as at the Lunar New Year of 2027.)
  // - `more`: a page to link to, if the day has one. With '#/kitchen', the Kitchen page says what day it
  //   is too, and `dish` (written as in `kitchen` below) gets a "Today" tag there.
  occasions: {
    timeZone: 'Asia/Shanghai',
    list: [
      { name: 'Winter Solstice', sun: 270, hold: 'dumpling', more: '#/kitchen', dish: 'Dumplings', text: 'the longest night of the year, and dumplings for dinner' },
      { name: 'Laba Festival', on: ['2027-01-15'], hold: 'congee', text: 'a pot of Laba congee, and the countdown to the New Year begins' },
      { name: 'Lunar New Year', on: ['2027-02-06'], hold: 'lantern', text: 'home, family, and far too much food' },
      { name: 'Lantern Festival', on: ['2027-02-20'], hold: 'tangyuan', text: 'the first full moon of the year, and a bowl of tangyuan' },
      { name: 'Dragon Boat Festival', on: ['2027-06-09'], hold: 'zongzi', text: 'zongzi, sticky rice wrapped in bamboo leaves' },
      { name: 'Mid-Autumn Festival', on: ['2027-09-15'], hold: 'mooncake', text: 'mooncakes, and the fullest moon of the year' },
    ],
  },

  // The portrait card at the top of the front page. 64 × 64, "#" = ink, "." = paper.
  avatar: {
    title: 'Head chef',
    alt: 'Pixel-art portrait of Xinrui with long wavy hair, a bow, and a chef’s hat',
    rows: [
      '................................................................',
      '................................................................',
      '................................................................',
      '......................................####..####................',
      '.....................................#....##....#...............',
      '...................................##............#..............',
      '..................................#...............#.............',
      '.......................#####..#####...............#.............',
      '....................################.............#..............',
      '..................###################...........#...............',
      '.................####################..#..#..#..#...............',
      '...............######################..#..#..#..#...............',
      '..............#######################...........#...............',
      '.............####################################...............',
      '............######.##############################...............',
      '............####..################################..............',
      '...........####..##################################.............',
      '..........#####.###################################.............',
      '..........####..####################################............',
      '.........####..#.####################################...........',
      '.........####.#...###################################...........',
      '........#######...####################################..........',
      '........###################...#....###################..........',
      '.......##################...........##################..........',
      '.......##################............##################.........',
      '......##################.............#######################....',
      '......##################..............########..#########..#....',
      '.....##################...............########...#######...#....',
      '.....##################...............########....#...#....#....',
      '.....##################................#######....#...#....#....',
      '.....#################.................#######...##...##...#....',
      '......################..................######..###.#.###..#....',
      '......###############....................#########.###.#####....',
      '.....################....................########.#####.####....',
      '.....###############..................##...#################....',
      '....###############...###............####..########.#####.......',
      '...###############....###............####...#############.......',
      '...###############....###............####....############.......',
      '..##.############.....###............####....##.##########......',
      '..##.############.....###............####....##..##########.....',
      '..###########..##.....###.............##.....#...##########.....',
      '..###########...#......#.....................#...###########....',
      '...##########.......#.#.#................#.#.#...###########....',
      '...##########......#.#.#................#.#.#...############....',
      '....###########..#..........................###########.####....',
      '.....##############........................############.####....',
      '.....##############.......................############..###.....',
      '.....################...................##############.####.....',
      '...##.#####################........######################.......',
      '..##..###################################################.......',
      '.##...########################....######################........',
      '.#...#####################.###....####.###############.##.......',
      '.#..#####################.#####...#####.##############..#.......',
      '.#.#####################.#####.###.#####.##############..##.....',
      '.#######################.###.#.....#.###.###############..##....',
      '..#####################.####.#.....#.####.###############..##...',
      '.#####################.#####.#.....#.#####.###############..#...',
      '.####################.#####.##.....##.####.################.#...',
      '.####.##############.#####.###.....###.####.#################...',
      '.####.#############.######.###.....###.#####.###############....',
      '..###.############.#######.###.....###.######.########.####.....',
      '..################.######.####.....####.######.#######.####.....',
      '...###.##########.######.#####.....#####.#####.######.####......',
      '.....#..########.#######.#####.....#####.######.####..###.......',
    ],
  },

  // The little me who walks the timeline from its start to "now", then over to whatever you point at.
  // Each frame is 12 × 17 and faces right: "#" = ink, "o" = paper, "." = see-through. The frames take
  // turns while walking; the last one is also the standing pose. Remove this to leave the walker out.
  // `eye` is the pixel [across, down] that shuts when it blinks, and when it dozes off at night.
  // `umbrella` goes up when it is raining or snowing at `weather` above: `at` is where its top left sits,
  // counted from the sprite's top left (so above the head is negative). Remove either to go without.
  // `props` are what it carries on the days in `occasions` above, drawn the same way, held in front.
  walker: {
    eye: [6, 8],
    props: {
      dumpling: { at: [10, 9], rows: ['...###...', '..#o#o#..', '.#o#o#o#.', '#ooooooo#', '.#######.'] },
      congee: { at: [10, 8], rows: ['..#..#.', '...#..#', '..#..#.', '#######', '#ooooo#', '.#ooo#.', '..###..'] },
      lantern: { at: [12, 7], rows: ['...#...', '.#####.', '#o#o#o#', '#o#o#o#', '.#####.', '...#...', '..#.#..'] },
      tangyuan: { at: [10, 10], rows: ['.##.##.', '#oo#oo#', '#######', '#ooooo#', '.#ooo#.', '..###..'] },
      zongzi: { at: [10, 9], rows: ['...#...', '..#o#..', '.#ooo#.', '#######', '#ooooo#', '#######'] },
      mooncake: { at: [10, 10], rows: ['.#####.', '#o#o#o#', '##ooo##', '#o###o#', '##ooo##', '.#####.'] },
    },
    umbrella: {
      at: [-2, -5],
      rows: [
        '.......#.......',
        '...#########...',
        '.#############.',
        '###############',
        '.......#.......',
      ],
    },
    frames: [
      [
        '...##.##....',
        '..#oo#oo#...',
        '.#ooooooo#..',
        '.#ooooooo#..',
        '..#ooooo#...',
        '..#######...',
        '.#########..',
        '####oooooo#.',
        '###ooo#ooo#.',
        '###ooooooo#.',
        '####oooo##..',
        '####.###....',
        '###.#####...',
        '##.#######..',
        '#...#####...',
        '....#...#...',
        '...##...##..',
      ],
      [
        '...##.##....',
        '..#oo#oo#...',
        '.#ooooooo#..',
        '.#ooooooo#..',
        '..#ooooo#...',
        '..#######...',
        '.#########..',
        '####oooooo#.',
        '###ooo#ooo#.',
        '###ooooooo#.',
        '####oooo##..',
        '####.###....',
        '###.#####...',
        '##.#######..',
        '#...#####...',
        '.....#.#....',
        '.....##.##..',
      ],
    ],
  },

  // `original` is the Chinese title, shown under the English one.
  reading: [
    { title: 'Red Star Over China', original: '红星照耀中国', author: 'Edgar Snow', note: 'Even in the dead of a northern winter, the heart can bloom like a plum blossom.' },
    { title: 'The Ming Dynasty, As It Was', original: '明朝那些事儿', author: 'Dangnian Mingyue', note: 'Live life on your own terms.' },
    { title: 'The Last Quarter of the Moon', original: '额尔古纳河右岸', author: 'Chi Zijian', note: 'Hardship is just part of life, and letting go is something you have to learn.' },
    { title: 'Me and the Temple of Earth', original: '我与地坛', author: 'Shi Tiesheng', note: 'No need to fear the end, or to fight every hard thing that comes your way.' },
    { title: 'The Lychee Road', original: '长安的荔枝', author: 'Ma Boyong', note: 'The first time through, I missed the point. Later, I saw myself in the story.' },
  ],

  kitchen: {
    dishes: ['Wensi tofu soup', 'Pork ribs with Longjing tea', 'White-cut chicken', 'Braised prawns'],
    pastries: ['Steamed buns', 'Rose buns', 'Pumpkin buns', 'Rustic loaves'],
    filled: ['Dumplings', 'Wontons'],
    favoriteFilling: 'Shrimp',
  },
};

/*
 * The timeline on the front page, and the Chapters page.
 * - Time runs left to right, from `start` to today.
 * - Each chapter (`limbs`) is a bar from `start` to `end` ('now' keeps it open).
 *   Its leaves are listed under it when you point at the bar (two or more of them; a lone leaf
 *   would only repeat the blurb). A leaf's `year` is shown unless it is the chapter's `span`.
 *   `more` links the chapter to a page.
 * - `page` is how the chapter reads on the Chapters page (newest first):
 *   `label` and `title` form the heading, `when` sits under it, then `text`, then an optional
 *   `list` of [when, text] rows.
 * - Vines are long-running habits. Each is named in one line under the chart, and a habit with a
 *   personal best also gets a dashed line under the axis. They began before `start`, so the lines
 *   run off the left edge.
 * - Marks are personal bests, pinned to a habit line on the day they happened.
 */
window.LIFE = {
  start: '2020-07-01',

  // `span` is the label shown beside the bar and under the lens.
  limbs: [
    {
      key: 'university', name: 'College', start: '2020-09-01', end: '2024-06-30', span: '2020–2024', more: '#/work',
      blurb: 'Four years of college, with research, competitions, and engineering projects along the way.',
      page: {
        label: '2020–2024', title: 'College', when: 'Sep 2020 – Jun 2024',
        text: 'Four years of classes, with plenty going on outside them.',
        list: [
          ['2021–2023', 'Research and academic competitions'],
          ['2021–2024', 'Engineering projects, from algorithms to full-stack apps'],
          ['Nov 2023 – Jun 2024', 'More research, plus an internship at an AI lab'],
        ],
      },
      leaves: [
        { title: 'Research and competitions', year: '2021–2023', text: 'My first research projects and a few academic competitions, on top of classes.' },
        { title: 'Engineering projects', year: '2021–2024', text: 'Everything from algorithms to full-stack apps.' },
        { title: 'AI lab internship', year: 'Nov 2023 – Jun 2024', text: 'More research senior year, plus an internship at an AI lab.' },
      ],
    },
    {
      key: 'founding', name: 'Co-founder', start: '2024-07-01', end: '2024-12-31', span: 'Jul – Dec 2024', more: '#/work',
      blurb: 'Co-founded a startup building consumer apps on top of large language models.',
      page: {
        label: '2024', title: 'Co-founder', when: 'Jul – Dec 2024',
        text: 'A short, intense run building consumer apps on top of large language models with a small team. It taught me a lot about pace, uncertainty, and how fast an idea changes once real people start using it.',
      },
      leaves: [
        { title: 'Co-founder', year: 'Jul – Dec 2024', text: 'Consumer AI apps, and everything that comes with putting them in front of real people.' },
        { title: 'Product, people, and growth', year: 'Jul – Dec 2024', text: 'Early-stage work: a bit of everything, all at once.' },
      ],
    },
    {
      key: 'pause', name: 'Time off', start: '2025-01-01', end: '2025-06-30', span: 'Jan – Jun 2025', more: '#/work',
      blurb: 'Six months off to rest, reflect, and reset.',
      page: {
        label: '2025', title: 'Time off', when: 'Jan – Jun 2025',
        text: 'Six months off after the startup, to rest, reflect, and see what still mattered once things got quiet.',
      },
      leaves: [
        { title: 'Six months off', year: 'Jan – Jun 2025', text: 'After the startup, I took six months off to rest and rethink what I wanted. I came back with a clearer sense of direction.' },
      ],
    },
    {
      // Kept deliberately vague: no company names, no projects.
      key: 'ops', name: 'Operations', start: '2025-07-01', end: '2026-12-17', span: 'Jul 2025 – Dec 2026', more: '#/work',
      blurb: 'Operations at an AI startup.',
      page: {
        label: '2025–2026', title: 'Operations', when: 'Jul 2025 – Dec 2026',
        text: 'Operations at an AI startup.',
      },
      leaves: [
        { title: 'Operations', year: 'Jul 2025 – Dec 2026', text: 'Operations at an AI startup.' },
      ],
    },
    {
      key: 'now', name: 'PM & DevRel', start: '2026-12-18', end: 'now', span: 'Dec 2026 – now', more: '#/work',
      blurb: 'Working in product management and developer relations.',
      page: {
        label: '2026–now', title: 'PM & DevRel', when: 'Dec 2026 – now',
        text: 'Working in product management and developer relations.',
      },
      leaves: [
        { title: 'PM and DevRel', year: 'Dec 2026 – now', text: 'Product management and developer relations, both as the day job.' },
      ],
    },
  ],

  vines: [
    { label: 'fitness', title: 'Fitness', text: 'I’ve been working out at the gym for years, since well before this timeline starts.' },
    { label: 'cooking', title: 'Cooking', text: 'Mostly Chinese food, plus a lot of baking.', more: '#/kitchen' },
    { label: 'cycling', title: 'Cycling', text: 'I’ve been riding a bike for as long as I can remember.' },
    { label: 'walks', title: 'Walking', text: 'Long, unhurried walks. An old habit that stuck.' },
  ],

  // Personal bests. `vine` is the label of the habit line the mark sits on.
  marks: [
    { vine: 'fitness', date: '2021-01-03', title: 'Longest run: 8 km', text: 'About 5 miles.' },
    { vine: 'fitness', date: '2022-11-27', title: 'Fastest run: 3:40 per km', text: 'That’s about 5:54 per mile.' },
    { vine: 'cycling', date: '2026-10-06', title: 'Longest ride: 18.04 km', text: 'About 11.2 miles. Next up: 20.27 km on New Year’s Eve to ring in 2027.' },
    { vine: 'fitness', date: '2026-11-25', title: 'Lowest body fat: 14%', text: 'Years of steady gym work, showing up.' },
  ],

  // Listed at the bottom of the Chapters page.
  awards: [
    'Outstanding Undergraduate Thesis Award, ACF, 2024',
    'Named a Pioneer Volunteer by the China Foundation for Poverty Alleviation, 2020 and 2021',
  ],
};
