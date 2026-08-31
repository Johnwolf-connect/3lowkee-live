"use client";

/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Heart,
  MessagesSquare,
  PanelRightClose,
  Play,
  Radio,
} from "lucide-react";
import {
  creatorVideos,
  platformKeys,
  platforms,
  popularClips,
  type CreatorVideo,
  type PlatformKey,
} from "@/lib/platforms";

const tiktokVideoPosts = [
  {
    id: "7605439224892116238",
    href: "https://www.tiktok.com/@3lowkee/video/7605439224892116238?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 1",
  },
  {
    id: "7657538420528434445",
    href: "https://www.tiktok.com/@3lowkee/video/7657538420528434445?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 2",
  },
  {
    id: "7162300157193637163",
    href: "https://www.tiktok.com/@3lowkee/video/7162300157193637163?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 3",
  },
  {
    id: "7584634374172183863",
    href: "https://www.tiktok.com/@3lowkee/video/7584634374172183863?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 4",
  },
  {
    id: "7504332751777189166",
    href: "https://www.tiktok.com/@3lowkee/video/7504332751777189166?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 5",
  },
  {
    id: "7583935661971983630",
    href: "https://www.tiktok.com/@3lowkee/video/7583935661971983630?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 6",
  },
  {
    id: "7539283070856219959",
    href: "https://www.tiktok.com/@3lowkee/video/7539283070856219959?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 7",
  },
  {
    id: "7631722435141733645",
    href: "https://www.tiktok.com/@3lowkee/video/7631722435141733645?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 8",
  },
  {
    id: "7393788984872226078",
    href: "https://www.tiktok.com/@3lowkee/video/7393788984872226078?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 9",
  },
  {
    id: "7641413238307015949",
    href: "https://www.tiktok.com/@3lowkee/video/7641413238307015949?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 10",
  },
  {
    id: "7550450724560211214",
    href: "https://www.tiktok.com/@3lowkee/video/7550450724560211214?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 11",
  },
  {
    id: "7540797087676484877",
    href: "https://www.tiktok.com/@3lowkee/video/7540797087676484877?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 12",
  },
  {
    id: "7595018592031182094",
    href: "https://www.tiktok.com/@3lowkee/video/7595018592031182094?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 13",
  },
  {
    id: "7596669318331436301",
    href: "https://www.tiktok.com/@3lowkee/video/7596669318331436301?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 14",
  },
  {
    id: "7639786774776089869",
    href: "https://www.tiktok.com/@3lowkee/video/7639786774776089869?is_from_webapp=1&sender_device=pc",
    label: "POPULAR",
    title: "Popular 3 LowKee TikTok video 15",
  },
] as const;

const tiktokPlayerUrl = (id: string) =>
  `https://www.tiktok.com/player/v1/${id}?controls=1&progress_bar=1&play_button=1&volume_control=1&fullscreen_button=1&timestamp=1&loop=0&autoplay=0`;

const instagramClips = [
  { shortcode: "Db3e3JiRsyH", type: "reel", title: "Bro was shaking up the whole screen" },
  { shortcode: "DbtKtM4xHLs", type: "reel", title: "These guns hit different" },
  { shortcode: "DbdwnxlxvHA", type: "reel", title: "They cooked my ahh" },
  { shortcode: "DcEZlPstQhF", type: "reel", title: "What have I done" },
  { shortcode: "DUiUrRQiAqc", type: "reel", title: "If only he turned around" },
  { shortcode: "DcTKHVzspr5", type: "reel", title: "I’m a parry demon" },
  { shortcode: "DNWNUKxy3Aw", type: "reel", title: "Hell is Us is lowkey some heat" },
  { shortcode: "DBcg0tsyXmv", type: "reel", title: "That’s crazy" },
  { shortcode: "DYR_p1wxMpN", type: "p", title: "I died way too many times on this" },
  { shortcode: "DY5Ia2IR1sb", type: "p", title: "Bro trying to get aura points" },
  { shortcode: "DYM1TSQRlSa", type: "p", title: "First time using Anna" },
  { shortcode: "DY0z0aexz8U", type: "p", title: "The enemies look insane" },
] as const;

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`platform-footer section-wrap ${className}`.trim()}>
      <Link className="platform-footer__brand" href="/" aria-label="3 LowKee home">
        <img src="/footer-3lowkee-logo.png" alt="3 LowKee" />
      </Link>
      <nav className="platform-footer__socials" aria-label="3 LowKee social links">
        {platformKeys.map((key) => (
          <a href={platforms[key].externalHref} target="_blank" rel="noreferrer" key={key}>
            {platforms[key].name}
          </a>
        ))}
      </nav>
      <div className="platform-footer__designer">
        <span>Designed by</span>
        <img src="/footer-john-wolf-logo.png" alt="John Wolf" />
      </div>
    </footer>
  );
}

function PlatformCardNav({ active }: { active: PlatformKey }) {
  return (
    <nav className={`platform-tabs platform-card-nav platform-card-nav--${active}`} aria-label="Platform pages">
      {platformKeys.map((key) => (
        <Link
          className={`platform-card-nav__link platform-link--${key}${key === active ? " is-active" : ""}`}
          href={`/${key}`}
          key={key}
        >
          <span className="platform-logo-frame"><img src={platforms[key].logo} alt="" /></span>
          <strong>{platforms[key].name}</strong>
        </Link>
      ))}
    </nav>
  );
}

export function PlatformExperience({ platform }: { platform: PlatformKey }) {
  const config = platforms[platform];
  const [activeVideo, setActiveVideo] = useState(creatorVideos[0]);
  const [activeKickVideo, setActiveKickVideo] = useState<CreatorVideo | null>(null);
  const [activeTwitchVideo, setActiveTwitchVideo] = useState<CreatorVideo | null>(null);
  const [isKickChatOpen, setIsKickChatOpen] = useState(true);
  const [isTwitchChatOpen, setIsTwitchChatOpen] = useState(true);
  const twitchParent = "lowkee-live.johnwolfvision14168.chatgpt.site";
  const cardsUpdateFeature = ["youtube", "shortform", "social"].includes(config.mode);
  const platformStyle = {
    "--platform-accent": config.accent,
    "--platform-accent-alt": config.accentAlt,
  } as CSSProperties;

  const playKickArchive = (video: CreatorVideo) => {
    setActiveKickVideo(video);
    window.requestAnimationFrame(() => {
      document.getElementById("kick-live")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const playYouTubeVideo = (video: CreatorVideo) => {
    setActiveVideo(video);
    window.requestAnimationFrame(() => {
      document.getElementById("youtube-watch")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const playTwitchVideo = (video: CreatorVideo) => {
    setActiveTwitchVideo(video);
    window.requestAnimationFrame(() => {
      document.getElementById("twitch-watch")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  if (config.mode === "kick") {
    return (
      <div
        className="platform-shell platform-shell--kick kick-channel-shell"
        style={platformStyle}
      >
        <header className="platform-header section-wrap">
          <Link className="brand" href="/" aria-label="3 LowKee home">
            <img
              className="brand-logo brand-logo--header"
              src="/3lowkee-logo-white.png"
              alt=""
            />
          </Link>

          <PlatformCardNav active={platform} />

          <a
            className="platform-official-link"
            href={config.externalHref}
            target="_blank"
            rel="noreferrer"
          >
            Official Kick <ArrowUpRight aria-hidden="true" />
          </a>
        </header>

        <main className="kick-channel-main">
          <section className="kick-channel-banner section-wrap">
            <div className="kick-channel-brand">
              <img src={config.logo} alt="Kick" />
              <p><span className="live-dot" /> {config.eyebrow}</p>
            </div>
            <div className="kick-channel-intro">
              <h1>Live pressure.<br />No filter.</h1>
              <p>{config.description}</p>
            </div>
            <div className="kick-channel-actions">
              <a href={config.externalHref} target="_blank" rel="noreferrer">
                Watch and follow <ArrowUpRight aria-hidden="true" />
              </a>
              <Link href="/youtube">Full library <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </section>

          <section
            className={`kick-channel-live section-wrap ${isKickChatOpen ? "" : "kick-channel-live--chat-closed"}`}
            id="kick-live"
            aria-label="3 LowKee live stream and chat"
          >
            <div className="kick-channel-player">
              {activeKickVideo ? (
                <iframe
                  key={activeKickVideo.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${activeKickVideo.youtubeId}?rel=0`}
                  title={`Watch ${activeKickVideo.title} by 3 LowKee`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <iframe
                  src="https://player.kick.com/3lowkee?autoplay=false&muted=true"
                  title="3 LowKee live on Kick"
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                />
              )}
              <span className="kick-channel-player-label">
                <span className="live-dot" />
                {activeKickVideo ? `Playing: ${activeKickVideo.title}` : "3 LowKee live on Kick"}
              </span>
              {activeKickVideo ? (
                <button
                  className="kick-return-live"
                  type="button"
                  onClick={() => setActiveKickVideo(null)}
                >
                  Return to live
                </button>
              ) : null}
            </div>

            {!isKickChatOpen ? (
              <button
                className="kick-chat-toggle kick-chat-toggle--channel"
                type="button"
                onClick={() => setIsKickChatOpen(true)}
                aria-controls="kick-channel-chat"
                aria-expanded="false"
                aria-label="Show live chat"
              >
                <MessagesSquare aria-hidden="true" /> Chat
              </button>
            ) : null}

            {isKickChatOpen ? (
              <aside className="kick-feature-chat kick-channel-chat" id="kick-channel-chat" aria-label="3 LowKee Kick chat">
                <div className="kick-chat-toolbar kick-chat-toolbar--feature">
                  <div className="kick-chat-title">
                    <strong>LIVE CHAT · VIEW HERE</strong>
                  </div>
                  <span className="kick-chat-status">UPDATING LIVE</span>
                </div>
                <button
                  className="kick-chat-collapse kick-chat-collapse--in-chat"
                  type="button"
                  onClick={() => setIsKickChatOpen(false)}
                  aria-controls="kick-channel-chat"
                  aria-expanded="true"
                  aria-label="Hide live chat and expand the stream"
                >
                  <PanelRightClose aria-hidden="true" />
                </button>
                <iframe
                  src="https://kick.com/popout/3lowkee/chat"
                  title="3 LowKee live chat on Kick"
                  allow="clipboard-write"
                  tabIndex={-1}
                />
                <div className="kick-chat-footer kick-chat-footer--feature">
                  <span>Watch here. Sign in and send on Kick.</span>
                  <a href={config.externalHref} target="_blank" rel="noreferrer">
                    Join chat <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </aside>
            ) : null}
          </section>

          <div className="kick-channel-content section-wrap" id="kick-library">
            <section className="kick-channel-shelf" aria-labelledby="kick-stream-videos">
              <div className="kick-shelf-heading">
                <div>
                  <p>WHEN THE LIVE ENDS</p>
                  <h2 id="kick-stream-videos">Stream Videos</h2>
                </div>
                <Link href="/youtube">View all</Link>
              </div>
              <div className="kick-media-row kick-channel-row">
                {creatorVideos.slice(0, 3).map((video, index) => (
                  <Button
                    className="kick-media-card"
                    type="button"
                    variant="ghost"
                    onClick={() => playKickArchive(video)}
                    aria-pressed={activeKickVideo?.youtubeId === video.youtubeId}
                    aria-label={`Play ${video.title} above`}
                    key={video.youtubeId}
                  >
                    <span className="kick-media-thumb">
                      <img src={video.image} alt="" />
                      <span className="kick-media-scrim" aria-hidden="true" />
                      <span className="kick-media-badge">{index === 0 ? "LATEST" : video.label}</span>
                      <span className="kick-media-play"><Play fill="currentColor" aria-hidden="true" /></span>
                      <span className="kick-media-watch">PLAY ABOVE</span>
                    </span>
                    <span className="kick-media-meta">
                      <span className="kick-media-avatar"><img src="/3lowkee-logo-white.png" alt="" /></span>
                      <span>
                        <strong>3 LowKee</strong>
                        <b>{video.title}</b>
                        <small>{video.subtitle}</small>
                      </span>
                    </span>
                  </Button>
                ))}
              </div>
            </section>

            <section className="kick-channel-shelf" aria-labelledby="kick-popular-clips">
              <div className="kick-shelf-heading">
                <div>
                  <p>SHORTER MOMENTS</p>
                  <h2 id="kick-popular-clips">Popular Clips</h2>
                </div>
                <a href={config.externalHref} target="_blank" rel="noreferrer">
                  View on Kick <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <div className="kick-media-row kick-channel-row kick-media-row--clips">
                {popularClips.slice(0, 3).map((video) => (
                  <Button
                    className="kick-media-card kick-media-card--clip"
                    type="button"
                    variant="ghost"
                    onClick={() => playKickArchive(video)}
                    aria-pressed={activeKickVideo?.youtubeId === video.youtubeId}
                    aria-label={`Play ${video.title} above`}
                    key={video.youtubeId}
                  >
                    <span className="kick-media-thumb">
                      <img src={video.image} alt="" />
                      <span className="kick-media-scrim" aria-hidden="true" />
                      <span className="kick-media-badge">{video.label}</span>
                      <span className="kick-media-play"><Play fill="currentColor" aria-hidden="true" /></span>
                      <span className="kick-media-watch">PLAY ABOVE</span>
                    </span>
                    <span className="kick-media-meta">
                      <span className="kick-media-avatar"><img src="/3lowkee-logo-white.png" alt="" /></span>
                      <span>
                        <strong>3 LowKee</strong>
                        <b>{video.title}</b>
                        <small>{video.subtitle}</small>
                      </span>
                    </span>
                  </Button>
                ))}
              </div>
            </section>

            <section className="kick-channel-shelf kick-channel-categories" aria-labelledby="kick-categories-heading">
              <div className="kick-shelf-heading">
                <div>
                  <p>RECENTLY PLAYED</p>
                  <h2 id="kick-categories-heading">Streamed Categories</h2>
                </div>
              </div>
              <div className="kick-category-row">
                {creatorVideos.map((video) => (
                  <Button
                    className="kick-category-card"
                    type="button"
                    variant="ghost"
                    onClick={() => playKickArchive(video)}
                    aria-label={`Play ${video.title} above`}
                    key={video.youtubeId}
                  >
                    <img src={video.image} alt="" />
                    <span className="kick-category-scrim" aria-hidden="true" />
                    <span className="kick-category-label">{video.label}</span>
                    <span className="kick-category-copy">
                      <strong>{video.title}</strong>
                      <small>3 LowKee</small>
                    </span>
                  </Button>
                ))}
              </div>
            </section>
          </div>
        </main>

        <SiteFooter />
      </div>
    );
  }

  if (config.mode === "twitch") {
    return (
      <div
        className="platform-shell platform-shell--twitch twitch-channel-shell"
        style={platformStyle}
      >
        <header className="platform-header youtube-channel-header twitch-channel-header section-wrap">
          <Link className="brand" href="/" aria-label="3 LowKee home">
            <img
              className="brand-logo brand-logo--header"
              src="/3lowkee-logo-white.png"
              alt=""
            />
          </Link>

          <PlatformCardNav active={platform} />

          <a
            className="platform-official-link"
            href={config.externalHref}
            target="_blank"
            rel="noreferrer"
          >
            Official Twitch <ArrowUpRight aria-hidden="true" />
          </a>
        </header>

        <main className="youtube-channel-main twitch-channel-main">
          <section className="youtube-channel-hero twitch-channel-hero section-wrap">
            <div className="youtube-channel-copy twitch-channel-copy">
              <div className="youtube-channel-brandbar twitch-channel-brandbar">
                <img src={config.logo} alt="Twitch" />
                <a href={config.externalHref} target="_blank" rel="noreferrer">
                  Follow <Heart fill="currentColor" aria-hidden="true" />
                </a>
              </div>

              <div className="twitch-hero-art" aria-hidden="true">
                <img className="twitch-hero-plus" src="/twitch-plus.png" alt="" />
                <img className="twitch-hero-gamer" src="/twitch-gamer-cutout.webp" alt="" />
              </div>

              <div className="youtube-channel-copybody twitch-channel-copybody">
                <p className="youtube-channel-kicker">{config.eyebrow}</p>
                <h1>
                  <span className="youtube-channel-headline-white">Watch<br />live.</span>
                  <span>Stay in<br />the room.</span>
                </h1>
                <div className="youtube-channel-copyfoot twitch-channel-copyfoot">
                  <p>{config.description}</p>
                  <a className="twitch-hero-watch-cta" href="#twitch-watch">
                    <Play fill="currentColor" aria-hidden="true" /> Watch more
                  </a>
                </div>
              </div>
            </div>

            <aside className="youtube-feature-stack twitch-feature-stack" aria-label="Featured Twitch videos">
              {creatorVideos.slice(0, 3).map((video, index) => (
                <Button
                  className="youtube-feature-card twitch-feature-card"
                  type="button"
                  variant="ghost"
                  onClick={() => playTwitchVideo(video)}
                  aria-label={`Play ${video.title} above`}
                  key={video.youtubeId}
                >
                  <img src={video.image} alt="" />
                  <span className="youtube-feature-shade" aria-hidden="true" />
                  <span className="youtube-feature-copy">
                    <small>{["LATEST STREAM", "MOST WATCHED", "FULL REPLAY"][index]}</small>
                    <strong>{video.title}</strong>
                  </span>
                  <span className="youtube-feature-play"><Play fill="currentColor" aria-hidden="true" /></span>
                </Button>
              ))}
            </aside>
          </section>

          <section className="youtube-watch-section section-wrap" id="twitch-watch" aria-labelledby="twitch-watch-title">
            <div className="youtube-section-heading youtube-watch-heading">
              <div>
                <p>{activeTwitchVideo ? "STREAM REPLAY" : "LIVE ON TWITCH"}</p>
                <h2 id="twitch-watch-title">{activeTwitchVideo ? activeTwitchVideo.title : "3 LowKee live. Stay in the room."}</h2>
              </div>
              <span>{activeTwitchVideo ? activeTwitchVideo.subtitle : "Watch the Twitch channel here, then choose a full replay whenever you want more."}</span>
            </div>

            <div className={`twitch-live-grid ${isTwitchChatOpen ? "" : "twitch-live-grid--chat-closed"}`}>
              <div className="youtube-player-frame twitch-player-frame">
                {activeTwitchVideo ? (
                  <iframe
                    key={activeTwitchVideo.youtubeId}
                    src={`https://www.youtube-nocookie.com/embed/${activeTwitchVideo.youtubeId}?rel=0`}
                    title={`Watch ${activeTwitchVideo.title} by 3 LowKee`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <iframe
                    key={`twitch-player-${twitchParent}`}
                    src={`https://player.twitch.tv/?channel=3lowkee&parent=${encodeURIComponent(twitchParent)}&autoplay=false&muted=true`}
                    title="3 LowKee live on Twitch"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                )}
                {activeTwitchVideo ? (
                  <button className="twitch-return-live" type="button" onClick={() => setActiveTwitchVideo(null)}>
                    Return to live
                  </button>
                ) : null}
              </div>

              {!isTwitchChatOpen ? (
                <button
                  className="twitch-chat-toggle"
                  type="button"
                  onClick={() => setIsTwitchChatOpen(true)}
                  aria-controls="twitch-live-chat"
                  aria-expanded="false"
                  aria-label="Show Twitch live chat"
                >
                  <MessagesSquare aria-hidden="true" /> Chat
                </button>
              ) : null}

              {isTwitchChatOpen ? (
                <aside className="twitch-live-chat" id="twitch-live-chat" aria-label="3 LowKee Twitch live chat">
                  <div className="twitch-chat-toolbar">
                    <span>LIVE CHAT · VIEW HERE</span>
                    <strong>UPDATING LIVE</strong>
                  </div>
                  <div className="twitch-chat-titlebar">
                    <button
                      type="button"
                      onClick={() => setIsTwitchChatOpen(false)}
                      aria-controls="twitch-live-chat"
                      aria-expanded="true"
                      aria-label="Hide live chat and expand the stream"
                    >
                      <PanelRightClose aria-hidden="true" />
                    </button>
                    <h3>Chat</h3>
                    <span className="twitch-chat-live-dot" aria-hidden="true" />
                  </div>
                  <iframe
                    key={`twitch-chat-${twitchParent}`}
                    src={`https://www.twitch.tv/embed/3lowkee/chat?parent=${encodeURIComponent(twitchParent)}&darkpopout`}
                    title="3 LowKee live chat on Twitch"
                    allow="clipboard-write"
                  />
                  <div className="twitch-chat-footer">
                    <span>Watch here. Sign in and send on Twitch.</span>
                    <a href={config.externalHref} target="_blank" rel="noreferrer">
                      Join chat on Twitch <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </aside>
              ) : null}
            </div>
          </section>

          <section className="youtube-library-section section-wrap" aria-labelledby="twitch-streams-title">
            <div className="youtube-section-heading">
              <div>
                <p>PAST BROADCASTS</p>
                <h2 id="twitch-streams-title">Full streams. Pick your next watch.</h2>
              </div>
              <span>Choose a replay and it will open above without leaving the 3 LowKee Twitch page.</span>
            </div>

            <div className="youtube-upload-grid">
              {creatorVideos.map((video) => (
                <Button
                  className={`youtube-upload-card ${activeTwitchVideo?.youtubeId === video.youtubeId ? "is-active" : ""}`}
                  type="button"
                  variant="ghost"
                  onClick={() => playTwitchVideo(video)}
                  aria-pressed={activeTwitchVideo?.youtubeId === video.youtubeId}
                  key={video.youtubeId}
                >
                  <span className="youtube-upload-thumb">
                    <img src={video.image} alt="" />
                    <span className="youtube-upload-shade" aria-hidden="true" />
                    <span className="youtube-upload-play"><Play fill="currentColor" aria-hidden="true" /></span>
                    <span className="youtube-upload-label">{video.label}</span>
                  </span>
                  <span className="youtube-upload-copy">
                    <strong>{video.title}</strong>
                    <small>{video.subtitle}</small>
                  </span>
                </Button>
              ))}
            </div>
          </section>

          <section className="youtube-clips-section section-wrap" aria-labelledby="twitch-clips-title">
            <div className="youtube-section-heading youtube-section-heading--light">
              <div>
                <p>SHORTER MOMENTS</p>
                <h2 id="twitch-clips-title">Chat moving. Pressure rising.</h2>
              </div>
              <span>Fast reactions, live-room energy, and moments worth running back.</span>
            </div>

            <div className="youtube-clips-grid">
              {popularClips.map((video, index) => (
                <Button
                  className="youtube-clip-card"
                  type="button"
                  variant="ghost"
                  onClick={() => playTwitchVideo(video)}
                  aria-label={`Play ${video.title} above`}
                  key={video.youtubeId}
                >
                  <span className="youtube-clip-index">0{index + 1}</span>
                  <img src={video.image} alt="" />
                  <span className="youtube-clip-shade" aria-hidden="true" />
                  <span className="youtube-clip-copy">
                    <small>{video.label}</small>
                    <strong>{video.title}</strong>
                  </span>
                  <span className="youtube-clip-play"><Play fill="currentColor" aria-hidden="true" /></span>
                </Button>
              ))}
            </div>
          </section>

          <section
            className="youtube-subscribe-section twitch-follow-section twitch-follow-art section-wrap"
            aria-label="Follow 3 LowKee on Twitch"
          >
            <img
              className="twitch-follow-artwork"
              src="/twitch-stream-banner.webp"
              alt="Twitch. Don’t miss the next live. Follow 3 LowKee on Twitch for live sessions, real-time reactions, and the community in the room."
            />
            <a className="twitch-follow-cta" href={config.externalHref} target="_blank" rel="noreferrer">
              Watch & follow <ArrowUpRight aria-hidden="true" />
            </a>
          </section>
        </main>

        <SiteFooter className="youtube-channel-footer twitch-channel-footer" />
      </div>
    );
  }

  if (config.mode === "shortform") {
    const tiktokProfileHref = "https://www.tiktok.com/@3lowkee";
    const tiktokLiveHref = "https://www.tiktok.com/@3lowkee/live";
    const featuredTikTok = tiktokVideoPosts[0];
    const tiktokCollections = tiktokVideoPosts.slice(1, 5);

    return (
      <div
        className="platform-shell platform-shell--tiktok tiktok-channel-shell"
        style={platformStyle}
      >
        <header className="platform-header tiktok-channel-header section-wrap">
          <Link className="brand" href="/" aria-label="3 LowKee home">
            <img
              className="brand-logo brand-logo--header"
              src="/3lowkee-logo-white.png"
              alt=""
            />
          </Link>

          <PlatformCardNav active={platform} />

          <a
            className="platform-official-link"
            href={config.externalHref}
            target="_blank"
            rel="noreferrer"
          >
            Official TikTok <ArrowUpRight aria-hidden="true" />
          </a>
        </header>

        <main className="tiktok-vision-main">
          <div className="tiktok-vision-composition section-wrap">
            <img
              className="tiktok-vision-gamer"
              src="/tiktok-gamer-cutout.webp"
              alt="3 LowKee seated with a controller"
            />

            <section className="tiktok-vision-stage" aria-labelledby="tiktok-vision-title">
              <div className="tiktok-vision-brandbar">
                <img src={config.logo} alt="TikTok" />
                <a href={config.externalHref} target="_blank" rel="noreferrer">
                  Follow <Heart fill="currentColor" aria-hidden="true" />
                </a>
              </div>

              <div className="tiktok-vision-herobody">
                <div className="tiktok-vision-copy">
                  <p>{config.eyebrow}</p>
                  <h1 id="tiktok-vision-title">
                    <span>Fast clips.</span>
                    Pure<br />reactions.
                  </h1>
                  <p>{config.description}</p>
                </div>

                <aside className="tiktok-vision-most" aria-label="3 LowKee TikTok clips">
                  <h2>Latest TikTok clips.</h2>
                  <div
                    className="tiktok-vision-most-card"
                    aria-label={`Play ${featuredTikTok.title}`}
                  >
                    <iframe
                      className="tiktok-vision-native-player"
                      src={tiktokPlayerUrl(featuredTikTok.id)}
                      title={featuredTikTok.title}
                      allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </aside>
              </div>

              <div className="tiktok-vision-actions">
                <a href="#tiktok-live">
                  <Play fill="currentColor" aria-hidden="true" /> Watch now
                </a>
                <a href={config.externalHref} target="_blank" rel="noreferrer">
                  <Play fill="currentColor" aria-hidden="true" /> Subscribe
                </a>
              </div>
            </section>

            <section className="tiktok-vision-steps" aria-label="Featured 3 LowKee videos">
              <h2 className="tiktok-vision-steps-title">Latest TikTok clips.</h2>
              <div className="tiktok-vision-step-grid">
                {tiktokCollections.map((video, index) => (
                  <article
                    className={`tiktok-vision-step-card tiktok-vision-step-card--${index + 1}`}
                    aria-label={`Play ${video.title}`}
                    key={video.id}
                  >
                    <iframe
                      className="tiktok-vision-native-player"
                      src={tiktokPlayerUrl(video.id)}
                      title={video.title}
                      loading="lazy"
                      allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </article>
                ))}
              </div>
            </section>
          </div>

          <section className="tiktok-vision-live section-wrap" id="tiktok-live" aria-labelledby="tiktok-live-title">
            <h2 id="tiktok-live-title">We are <span>live.</span></h2>
            <div className="tiktok-vision-live-grid">
              <aside className="tiktok-vision-live-card">
                <img className="tiktok-vision-live-gamer" src="/tiktok-gamer-cutout.webp" alt="" />
                <span aria-hidden="true" />
                <div>
                  <img src={config.logo} alt="TikTok" />
                  <small>OFFICIAL CREATOR FEED</small>
                  <strong>3 LowKee on TikTok</strong>
                  <p>The live room is reserved on the right.</p>
                </div>
              </aside>
              <div className="tiktok-vision-player tiktok-vision-player--live">
                <div className="tiktok-live-topline">
                  <span><Radio aria-hidden="true" /> TikTok Live</span>
                  <small>@3lowkee</small>
                </div>
                <div className="tiktok-live-ready">
                  <img src={config.logo} alt="TikTok" />
                  <span>LIVE ROOM READY</span>
                  <h3>3 LowKee goes live here.</h3>
                  <p>This side is dedicated to his TikTok broadcast—not prerecorded content from another platform.</p>
                  <a href={tiktokLiveHref} target="_blank" rel="noreferrer">
                    Check TikTok Live <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="tiktok-vision-feed section-wrap" aria-labelledby="tiktok-feed-title">
            <div className="tiktok-vision-feedbar">
              <div>
                <strong id="tiktok-feed-title">Popular</strong>
                <span>3 LowKee on TikTok</span>
              </div>
              <a href={tiktokProfileHref} target="_blank" rel="noreferrer">
                Open TikTok <ArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div className="tiktok-vision-popular-grid" aria-label="Popular 3 LowKee TikTok videos">
              {Array.from({ length: 15 }, (_, index) => {
                const video = tiktokVideoPosts[index];

                return video ? (
                  <article className="tiktok-vision-popular-card" key={video.id}>
                    <iframe
                      src={tiktokPlayerUrl(video.id)}
                      title={video.title}
                      loading="lazy"
                      allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </article>
                ) : (
                  <div
                    className="tiktok-vision-popular-card tiktok-vision-popular-card--ready"
                    aria-label="TikTok video slot ready"
                    key={`tiktok-ready-${index}`}
                  />
                );
              })}
            </div>
          </section>
        </main>

        <SiteFooter className="tiktok-channel-footer" />
      </div>
    );
  }

  if (config.mode === "youtube") {
    return (
      <div
        className="platform-shell platform-shell--youtube youtube-channel-shell"
        style={platformStyle}
      >
        <header className="platform-header youtube-channel-header section-wrap">
          <Link className="brand" href="/" aria-label="3 LowKee home">
            <img
              className="brand-logo brand-logo--header"
              src="/3lowkee-logo-white.png"
              alt=""
            />
          </Link>

          <PlatformCardNav active={platform} />

          <a
            className="platform-official-link"
            href={config.externalHref}
            target="_blank"
            rel="noreferrer"
          >
            Official YouTube <ArrowUpRight aria-hidden="true" />
          </a>
        </header>

        <main className="youtube-channel-main">
          <section className="youtube-channel-hero section-wrap">
            <div className="youtube-channel-copy youtube-hero-copy">
              <div className="youtube-channel-brandbar youtube-hero-brandbar">
                <img src={config.logo} alt="YouTube" />
                <a href={config.externalHref} target="_blank" rel="noreferrer">
                  Subscribe <Bell fill="currentColor" aria-hidden="true" />
                </a>
              </div>

              <div className="youtube-hero-art" aria-hidden="true">
                <img className="youtube-hero-plus" src="/youtube-plus.png" alt="" />
                <span className="youtube-hero-gamer-alignment">
                  <img className="youtube-hero-gamer" src="/youtube-gamer-cutout.png" alt="" />
                </span>
              </div>

              <div className="youtube-channel-copybody youtube-hero-copybody">
                <p className="youtube-channel-kicker">{config.eyebrow}</p>
                <h1>
                  <span className="youtube-channel-headline-white">Press<br />Play.</span>
                  <span>Stay for<br />the run.</span>
                </h1>
                <div className="youtube-channel-copyfoot youtube-hero-copyfoot">
                  <p>{config.description}</p>
                  <a className="youtube-hero-watch-cta" href="#youtube-watch">
                    <Play fill="currentColor" aria-hidden="true" /> Watch more
                  </a>
                </div>
              </div>
            </div>

            <aside className="youtube-feature-stack" aria-label="Featured YouTube videos">
              {creatorVideos.slice(0, 3).map((video, index) => (
                <Button
                  className="youtube-feature-card"
                  type="button"
                  variant="ghost"
                  onClick={() => playYouTubeVideo(video)}
                  aria-label={`Play ${video.title} above`}
                  key={video.youtubeId}
                >
                  <img src={video.image} alt="" />
                  <span className="youtube-feature-shade" aria-hidden="true" />
                  <span className="youtube-feature-copy">
                    <small>{["LATEST VIDEO", "MOST VIEWED", "FULL RUNS"][index]}</small>
                    <strong>{video.title}</strong>
                  </span>
                  <span className="youtube-feature-play"><Play fill="currentColor" aria-hidden="true" /></span>
                </Button>
              ))}
            </aside>
          </section>

          <section className="youtube-watch-section section-wrap" id="youtube-watch" aria-labelledby="youtube-watch-title">
            <div className="youtube-section-heading youtube-watch-heading">
              <div>
                <p>NOW PLAYING</p>
                <h2 id="youtube-watch-title">{activeVideo.title}</h2>
              </div>
              <span>{activeVideo.subtitle}</span>
            </div>

            <div className="youtube-watch-grid">
              <div className="youtube-player-frame">
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                  title={`Watch ${activeVideo.title} by 3 LowKee`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <aside className="youtube-playlist" aria-label="Choose another video">
                <div className="youtube-playlist-header">
                  <span>UP NEXT</span>
                  <strong>{creatorVideos.length} full videos</strong>
                </div>
                <div className="youtube-playlist-items">
                  {creatorVideos.map((video, index) => (
                    <Button
                      className={`youtube-playlist-item ${activeVideo.youtubeId === video.youtubeId ? "is-active" : ""}`}
                      type="button"
                      variant="ghost"
                      onClick={() => playYouTubeVideo(video)}
                      aria-pressed={activeVideo.youtubeId === video.youtubeId}
                      key={video.youtubeId}
                    >
                      <span className="youtube-playlist-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="youtube-playlist-thumb">
                        <img src={video.image} alt="" />
                        <Play fill="currentColor" aria-hidden="true" />
                      </span>
                      <span className="youtube-playlist-copy">
                        <small>{video.label}</small>
                        <strong>{video.title}</strong>
                        <span>3 LowKee</span>
                      </span>
                    </Button>
                  ))}
                </div>
              </aside>
            </div>
          </section>

          <section className="youtube-library-section section-wrap" aria-labelledby="youtube-uploads-title">
            <div className="youtube-section-heading">
              <div>
                <p>LATEST UPLOADS</p>
                <h2 id="youtube-uploads-title">Full runs. Pick your next watch.</h2>
              </div>
              <span>Choose any episode and it will play above without leaving 3 LowKee.</span>
            </div>

            <div className="youtube-upload-grid">
              {creatorVideos.map((video) => (
                <Button
                  className={`youtube-upload-card ${activeVideo.youtubeId === video.youtubeId ? "is-active" : ""}`}
                  type="button"
                  variant="ghost"
                  onClick={() => playYouTubeVideo(video)}
                  aria-pressed={activeVideo.youtubeId === video.youtubeId}
                  key={video.youtubeId}
                >
                  <span className="youtube-upload-thumb">
                    <img src={video.image} alt="" />
                    <span className="youtube-upload-shade" aria-hidden="true" />
                    <span className="youtube-upload-play"><Play fill="currentColor" aria-hidden="true" /></span>
                    <span className="youtube-upload-label">{video.label}</span>
                  </span>
                  <span className="youtube-upload-copy">
                    <strong>{video.title}</strong>
                    <small>{video.subtitle}</small>
                  </span>
                </Button>
              ))}
            </div>
          </section>

          <section className="youtube-clips-section section-wrap" aria-labelledby="youtube-clips-title">
            <div className="youtube-section-heading youtube-section-heading--light">
              <div>
                <p>SHORTER MOMENTS</p>
                <h2 id="youtube-clips-title">Best moments. Zero waiting.</h2>
              </div>
              <span>Quick reactions, hard turns, and the moments worth replaying.</span>
            </div>

            <div className="youtube-clips-grid">
              {popularClips.map((video, index) => (
                <Button
                  className="youtube-clip-card"
                  type="button"
                  variant="ghost"
                  onClick={() => playYouTubeVideo(video)}
                  aria-label={`Play ${video.title} above`}
                  key={video.youtubeId}
                >
                  <span className="youtube-clip-index">0{index + 1}</span>
                  <img src={video.image} alt="" />
                  <span className="youtube-clip-shade" aria-hidden="true" />
                  <span className="youtube-clip-copy">
                    <small>{video.label}</small>
                    <strong>{video.title}</strong>
                  </span>
                  <span className="youtube-clip-play"><Play fill="currentColor" aria-hidden="true" /></span>
                </Button>
              ))}
            </div>
          </section>

          <section className="youtube-subscribe-section section-wrap">
            <div>
              <img src={config.logo} alt="YouTube" />
              <h2>Don’t miss the next run.</h2>
              <p>Subscribe to 3 LowKee Gaming for full playthroughs, reactions, and every new upload.</p>
            </div>
            <a href={config.externalHref} target="_blank" rel="noreferrer">
              Watch & subscribe <ArrowUpRight aria-hidden="true" />
            </a>
          </section>
        </main>

        <SiteFooter className="youtube-channel-footer" />
      </div>
    );
  }

  if (config.mode === "social") {
    return (
      <div
        className="platform-shell platform-shell--instagram instagram-vision-shell"
        style={platformStyle}
      >
        <header className="platform-header instagram-vision-header section-wrap">
          <Link className="brand" href="/" aria-label="3 LowKee home">
            <img className="brand-logo brand-logo--header" src="/3lowkee-logo-white.png" alt="" />
          </Link>

          <PlatformCardNav active={platform} />

          <a className="platform-official-link" href={config.externalHref} target="_blank" rel="noreferrer">
            Official Instagram <ArrowUpRight aria-hidden="true" />
          </a>
        </header>

        <main className="instagram-vision-main section-wrap">
          <section className="instagram-vision-hero" aria-labelledby="instagram-page-title">
            <div className="instagram-vision-wordmark" id="instagram-page-title">
              <img src={config.logo} alt="" />
              <span>Instagram</span>
            </div>

            <div className="instagram-vision-anime-banner">
              <img src="/instagram-pillars.jpeg" alt="Demon Slayer Pillars character collage" />
            </div>

            <div className="instagram-vision-action-card">
              <h1>It’s all<br />about<br />the vybes</h1>
              <div>
                <a className="instagram-vision-subscribe" href={config.externalHref} target="_blank" rel="noreferrer">Subscribe</a>
                <a href={config.externalHref} target="_blank" rel="noreferrer">Visit me</a>
              </div>
            </div>

            <img
              className="instagram-vision-gamer"
              src="/instagram-gamer-cutout.webp"
              alt="3 LowKee holding a controller"
            />
          </section>

          <section className="instagram-vision-posts" aria-labelledby="instagram-posts-title">
            <h2 id="instagram-posts-title">Latest Posts</h2>
            <div className="instagram-vision-post-grid">
              {instagramClips.map((clip) => (
                <div
                  className="instagram-vision-post-card"
                  key={clip.shortcode}
                >
                  <iframe
                    src={`https://www.instagram.com/${clip.type}/${clip.shortcode}/embed/`}
                    title={clip.title}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="instagram-vision-community" aria-labelledby="instagram-anime-title">
            <div className="instagram-vision-community-mark" aria-hidden="true">
              <img src={config.logo} alt="" />
              <span>Instagram</span>
            </div>

            <div className="instagram-vision-anime-heading">
              <h2 id="instagram-anime-title">Upcoming Anime</h2>
              <a href="https://kick.com/3lowkee" target="_blank" rel="noreferrer">
                Watch live on <strong>Kick</strong><i aria-hidden="true" />
              </a>
            </div>
            <a
              className="instagram-vision-anime-feature"
              href="https://kick.com/3lowkee"
              target="_blank"
              rel="noreferrer"
              aria-label="Watch 3 LowKee live on Kick"
            >
              <img src="/instagram-anime-lineup.jpeg" alt="Upcoming anime character collage" />
            </a>
          </section>
        </main>

        <SiteFooter className="instagram-vision-footer" />
      </div>
    );
  }

  const renderFeature = () => {
    if (config.mode === "twitch") {
      return (
        <iframe
          src="https://player.twitch.tv/?channel=3lowkee&parent=lowkee-live.johnwolfvision14168.chatgpt.site&muted=true"
          title="3 LowKee live on Twitch"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      );
    }

    if (config.mode === "youtube") {
      return (
        <iframe
          key={activeVideo.youtubeId}
          src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
          title={`Watch ${activeVideo.title} by 3 LowKee`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      );
    }

    return (
      <div className={`shortform-stage shortform-stage--${config.mode}`}>
        <img src={activeVideo.image} alt="" />
        <span className="shortform-scrim" aria-hidden="true" />
        <div className="shortform-copy">
          <span>{activeVideo.label}</span>
          <h2>{activeVideo.title}</h2>
          <p>{activeVideo.subtitle}</p>
          <a href={config.externalHref} target="_blank" rel="noreferrer">
            Open {config.name} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`platform-shell platform-shell--${platform}`}
      style={platformStyle}
    >
      <header className="platform-header section-wrap">
        <Link className="brand" href="/" aria-label="3 LowKee home">
          <img
            className="brand-logo brand-logo--header"
            src="/3lowkee-logo-white.png"
            alt=""
          />
        </Link>

        <PlatformCardNav active={platform} />

        <a
          className="platform-official-link"
          href={config.externalHref}
          target="_blank"
          rel="noreferrer"
        >
          Official {config.name} <ArrowUpRight aria-hidden="true" />
        </a>
      </header>

      <main>
        <section className="platform-hero section-wrap">
          <div className="platform-hero-copy">
            <Link className="back-home" href="/">
              <ArrowLeft aria-hidden="true" /> 3 LowKee home
            </Link>
            <p className="platform-eyebrow">
              <span className={`platform-brandmark platform-brandmark--${platform}`}>
                <img src={config.logo} alt="" />
              </span>
              {config.eyebrow}
            </p>
            <h1>{config.headline}</h1>
            <p>{config.description}</p>
            <div className="platform-actions">
              <a href={config.externalHref} target="_blank" rel="noreferrer">
                {config.action} <ArrowUpRight aria-hidden="true" />
              </a>
              <Link href="/#watch">Watch the full library</Link>
            </div>
          </div>

          <div className="platform-feature">
            <div className="platform-feature-toolbar">
              <span><i /> Featured on {config.name}</span>
              <strong>{config.handle}</strong>
            </div>
            <div className="platform-feature-media">{renderFeature()}</div>
          </div>

          <aside className="platform-sidecards" aria-label={`${config.name} page highlights`}>
            <article>
              <span>WATCH</span>
              <strong>Watch here</strong>
              <p>Stay inside the 3 LowKee site for featured playback.</p>
            </article>
            <article>
              <span>FOLLOW</span>
              <strong>Go official</strong>
              <p>Follow or subscribe directly on {config.name}.</p>
            </article>
          </aside>
        </section>

        <section className="platform-library section-wrap">
          <div className="platform-section-heading">
            <div>
              <p>CREATOR PICKS</p>
              <h2>Keep the run going.</h2>
            </div>
            <span>
              {cardsUpdateFeature
                ? "Choose a card to update the feature above."
                : "More from the 3 LowKee creator library."}
            </span>
          </div>

          <div className="platform-card-grid">
            {creatorVideos.map((video) => {
              const cardContent = (
                <>
                  <img src={video.image} alt="" />
                  <span className="platform-card-scrim" aria-hidden="true" />
                  <span className="platform-card-label">{video.label}</span>
                  <span className="platform-card-play"><Play fill="currentColor" aria-hidden="true" /></span>
                  <span className="platform-card-copy">
                    <strong>{video.title}</strong>
                    <small>{video.subtitle}</small>
                  </span>
                </>
              );

              return cardsUpdateFeature ? (
                <Button
                  className={`platform-content-card ${activeVideo.youtubeId === video.youtubeId ? "is-active" : ""}`}
                  type="button"
                  variant="ghost"
                  onClick={() => setActiveVideo(video)}
                  aria-pressed={activeVideo.youtubeId === video.youtubeId}
                  key={video.youtubeId}
                >
                  {cardContent}
                </Button>
              ) : (
                <a
                  className="platform-content-card"
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  key={video.youtubeId}
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </section>

        <section className="platform-cta section-wrap">
          <img src={config.featureImage} alt="" />
          <span className="platform-cta-scrim" aria-hidden="true" />
          <div>
            <p>{config.handle}</p>
            <h2>Take the community with you.</h2>
          </div>
          <a href={config.externalHref} target="_blank" rel="noreferrer">
            {config.action} <ArrowUpRight aria-hidden="true" />
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
