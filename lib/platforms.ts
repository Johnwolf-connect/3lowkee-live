export const platformKeys = [
  "kick",
  "youtube",
  "twitch",
  "tiktok",
  "instagram",
] as const;

export type PlatformKey = (typeof platformKeys)[number];

export type PlatformConfig = {
  name: string;
  logo: string;
  handle: string;
  action: string;
  externalHref: string;
  accent: string;
  accentAlt: string;
  eyebrow: string;
  headline: string;
  description: string;
  featureImage: string;
  cardClass: string;
  mode: "kick" | "youtube" | "twitch" | "shortform" | "social";
};

export type CreatorVideo = {
  title: string;
  subtitle: string;
  label: string;
  youtubeId: string;
  image: string;
  href: string;
};

export const creatorVideos: CreatorVideo[] = [
  {
    title: "I can’t be getting cooked like this🤦🏿‍♂️",
    subtitle: "3 LowKee’s latest YouTube upload",
    label: "STORY RUN",
    youtubeId: "-AHOSI9kXU0",
    image: "https://i.ytimg.com/vi/-AHOSI9kXU0/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=-AHOSI9kXU0",
  },
  {
    title: "No More Room in Hell 2",
    subtitle: "We are not surviving this",
    label: "HORROR",
    youtubeId: "wVA2Fph8Pps",
    image: "https://i.ytimg.com/vi/wVA2Fph8Pps/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=wVA2Fph8Pps",
  },
  {
    title: "Hell Is Us",
    subtitle: "The truth stays hidden",
    label: "ACTION",
    youtubeId: "Pw6zAK5j8go",
    image: "https://i.ytimg.com/vi/Pw6zAK5j8go/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=Pw6zAK5j8go",
  },
  {
    title: "High On Life",
    subtitle: "The galaxy is in trouble",
    label: "FPS",
    youtubeId: "gDUg7w5airQ",
    image: "https://i.ytimg.com/vi/gDUg7w5airQ/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=gDUg7w5airQ",
  },
];

export const popularClips: CreatorVideo[] = [
  {
    title: "No warning. Just pressure.",
    subtitle: "A moment worth running back",
    label: "ACTION CLIP",
    youtubeId: "QapNBksln_8",
    image: "https://i.ytimg.com/vi/QapNBksln_8/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=QapNBksln_8",
  },
  {
    title: "The room changed fast.",
    subtitle: "That reaction said everything",
    label: "HORROR CLIP",
    youtubeId: "7S1dDMdhrEQ",
    image: "https://i.ytimg.com/vi/7S1dDMdhrEQ/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=7S1dDMdhrEQ",
  },
  {
    title: "One more try.",
    subtitle: "The runback got personal",
    label: "BOSS CLIP",
    youtubeId: "dik1HZGLVck",
    image: "https://i.ytimg.com/vi/dik1HZGLVck/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=dik1HZGLVck",
  },
  {
    title: "The pressure stayed on.",
    subtitle: "Quick reactions under fire",
    label: "FPS CLIP",
    youtubeId: "KEh9AnC0fEQ",
    image: "https://i.ytimg.com/vi/KEh9AnC0fEQ/hqdefault.jpg",
    href: "https://www.youtube.com/watch?v=KEh9AnC0fEQ",
  },
];

export const platforms: Record<PlatformKey, PlatformConfig> = {
  kick: {
    name: "Kick",
    logo: "/platform-kick.png",
    handle: "@3lowkee",
    action: "Watch & follow",
    externalHref: "https://kick.com/3lowkee",
    accent: "#53fc18",
    accentAlt: "#1b9e20",
    eyebrow: "THE LIVE HOME",
    headline: "Live pressure. No filter.",
    description:
      "The live-first side of 3 LowKee—full sessions, real-time reactions, and the community in the room when it happens.",
    featureImage: "https://i.ytimg.com/vi/QapNBksln_8/hqdefault.jpg",
    cardClass: "social-card--kick",
    mode: "kick",
  },
  youtube: {
    name: "YouTube",
    logo: "/platform-youtube.png",
    handle: "@3lowkeeGaming",
    action: "Watch & subscribe",
    externalHref: "https://youtube.com/@3lowkeegaming?si=ao9IhSL48Cy1kxDl",
    accent: "#ff3030",
    accentAlt: "#9d101b",
    eyebrow: "THE FULL LIBRARY",
    headline: "Long runs. Best moments.",
    description:
      "Playthroughs, horror reactions, and complete gaming stories—all organized for the next watch.",
    featureImage: "https://i.ytimg.com/vi/Pw6zAK5j8go/hqdefault.jpg",
    cardClass: "social-card--youtube",
    mode: "youtube",
  },
  twitch: {
    name: "Twitch",
    logo: "/platform-twitch.png",
    handle: "@3lowkee",
    action: "Watch & follow",
    externalHref: "https://m.twitch.tv/3lowkee/home",
    accent: "#a970ff",
    accentAlt: "#5f2bbd",
    eyebrow: "THE TWITCH CHANNEL",
    headline: "Another door into live.",
    description:
      "Follow the channel, catch live sessions, and stay close to the community from the Twitch side.",
    featureImage: "https://i.ytimg.com/vi/7S1dDMdhrEQ/hqdefault.jpg",
    cardClass: "social-card--twitch",
    mode: "twitch",
  },
  tiktok: {
    name: "TikTok",
    logo: "/platform-tiktok.png",
    handle: "@3lowkee",
    action: "Clips & follow",
    externalHref: "https://www.tiktok.com/@3lowkee?_r=1&_t=ZT-998Ti3jDIwo",
    accent: "#25f4ee",
    accentAlt: "#fe2c55",
    eyebrow: "THE QUICK HIT",
    headline: "Fast clips. Pure reactions.",
    description:
      "The quickest 3 LowKee moments—sharp reactions, short gameplay bursts, and clips made to run back.",
    featureImage: "https://i.ytimg.com/vi/gDUg7w5airQ/hqdefault.jpg",
    cardClass: "social-card--tiktok",
    mode: "shortform",
  },
  instagram: {
    name: "Instagram",
    logo: "/platform-instagram.png",
    handle: "@3lowkee_gaming",
    action: "Reels & follow",
    externalHref: "https://www.instagram.com/3lowkee_gaming/",
    accent: "#ff3d9e",
    accentAlt: "#7b35ff",
    eyebrow: "THE VISUAL FEED",
    headline: "Games beyond the stream.",
    description:
      "Reels, creator updates, standout frames, and the visual side of the 3 LowKee community.",
    featureImage: "https://i.ytimg.com/vi/KEh9AnC0fEQ/hqdefault.jpg",
    cardClass: "social-card--instagram",
    mode: "social",
  },
};
