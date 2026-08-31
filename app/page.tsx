"use client";

/* eslint-disable @next/next/no-img-element */
import { createElement, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/platform-experience";
import {
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Gamepad2,
  MessagesSquare,
  PanelRightClose,
  Play,
  Radio,
} from "lucide-react";
import {
  creatorVideos as videos,
  platformKeys,
  platforms,
  popularClips,
  type CreatorVideo,
} from "@/lib/platforms";

const categories = [
  {
    number: "01",
    title: "HORROR",
    copy: "Bad decisions, dark hallways, and no guarantee everybody makes it out.",
    games: "Alan Wake 2  /  Resident Evil 7  /  REPO",
    image: "https://i.ytimg.com/vi/dik1HZGLVck/hqdefault.jpg",
    className: "genre-card--horror",
  },
  {
    number: "02",
    title: "FPS",
    copy: "Fast reactions, loud loadouts, and campaigns that keep moving.",
    games: "BioShock  /  High On Life  /  More incoming",
    image: "https://i.ytimg.com/vi/KEh9AnC0fEQ/hqdefault.jpg",
    className: "genre-card--fps",
  },
  {
    number: "03",
    title: "FIGHTING",
    copy: "Boss pressure, clean counters, and the runback when it gets personal.",
    games: "Nioh 3  /  Sifu  /  Final Fantasy VII",
    image: "https://i.ytimg.com/vi/WIY1XNVa_Jo/hqdefault.jpg",
    className: "genre-card--fight",
  },
];

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(videos[0]);
  const [isChatOpen, setIsChatOpen] = useState(true);

  const playOnSite = (video: CreatorVideo) => {
    setActiveVideo(video);
    window.requestAnimationFrame(() => {
      document.getElementById("watch")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <div className="site-shell" id="top">
      <div className="ambient ambient--one" aria-hidden="true" />
      <div className="ambient ambient--two" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="3 LowKee home">
          <img
            className="brand-logo brand-logo--header"
            src="/3lowkee-logo-white.png"
            alt=""
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#live">Live</a>
          <a href="#watch">Watch</a>
          <a href="#games">Games</a>
          <a href="#about">About</a>
        </nav>

        <Link
          className="header-live-link"
          href="/kick"
        >
          <span className="live-dot" /> Kick page
          <ArrowRight aria-hidden="true" />
        </Link>
      </header>

      <main>
        <section className="hero section-wrap" id="live">
          <nav className="platform-rail" aria-label="Explore 3 LowKee platform pages">
            <span className="platform-rail-label">PLATFORMS</span>
            {platformKeys.map((key) => (
              <Link className={`platform-link platform-link--${key}`} href={`/${key}`} key={key}>
                <span className="platform-logo-frame">
                  <img src={platforms[key].logo} alt="" />
                </span>
                <strong>{platforms[key].name}</strong>
              </Link>
            ))}
          </nav>

          <div className="hero-intro">
            <div className="hero-art-grid" aria-hidden="true">
              <img src={videos[0].image} alt="" />
              <img src={videos[2].image} alt="" />
              <img src={videos[3].image} alt="" />
            </div>
            <span className="hero-intro-scrim" aria-hidden="true" />
            <div className="hero-intro-content">
              <p className="eyebrow">
                <span>FPS</span>
                <span>HORROR</span>
                <span>FIGHT GAMES</span>
              </p>
              <h1>
                LIVE GAMES.
                <span>LOWKEE ENERGY.</span>
              </h1>
              <p className="hero-copy">
                Pull up for the playthroughs, the pressure, and the moments that
                were definitely supposed to happen.
              </p>
              <div className="hero-actions">
                <Link href="/kick"><Play fill="currentColor" aria-hidden="true" /> Enter live</Link>
                <a href="#watch">Browse the library</a>
              </div>
            </div>
            <div className="hero-stats" aria-label="3 LowKee channel highlights">
              <article><strong>05</strong><span>Platform pages</span></article>
              <article><strong>LIVE</strong><span>Kick feed first</span></article>
            </div>
          </div>

          <div className={`broadcast-shell ${isChatOpen ? "" : "broadcast-shell--chat-closed"}`}>
            <div className="player-panel">
              <div className="player-toolbar">
                <div>
                  <span className="live-dot" />
                  <strong>LIVE ON KICK</strong>
                </div>
                <span className="signal-label">LIVE WHEN HE IS</span>
              </div>
              <div className="player-ratio">
                <iframe
                  src="https://player.kick.com/3lowkee?autoplay=false&muted=true"
                  title="3 LowKee live on Kick"
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                />
              </div>
              {!isChatOpen ? (
                <button
                  className="kick-chat-toggle kick-chat-toggle--floating"
                  type="button"
                  onClick={() => setIsChatOpen(true)}
                  aria-controls="home-kick-chat"
                  aria-expanded="false"
                  aria-label="Show live chat"
                >
                  <MessagesSquare aria-hidden="true" /> Chat
                </button>
              ) : null}
            </div>

            {isChatOpen ? (
              <aside className="kick-chat-panel" id="home-kick-chat" aria-label="3 LowKee Kick chat">
                <div className="kick-chat-toolbar">
                  <div className="kick-chat-title">
                    <span className="live-dot" />
                    <strong>LIVE CHAT · VIEW HERE</strong>
                  </div>
                  <span className="kick-chat-status">UPDATING LIVE</span>
                </div>
                <button
                  className="kick-chat-collapse kick-chat-collapse--in-chat"
                  type="button"
                  onClick={() => setIsChatOpen(false)}
                  aria-controls="home-kick-chat"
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
                <div className="kick-chat-footer">
                  <span>Watch the conversation here. Sign in and send on Kick.</span>
                  <a
                    href="https://kick.com/3lowkee"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Join chat on Kick <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </aside>
            ) : null}

            <aside className="channel-panel">
              <div className="channel-topline">
                <span>OFFICIAL KICK</span>
                <Radio aria-hidden="true" />
              </div>
              <div className="channel-identity">
                <div className="avatar-fallback" aria-hidden="true">
                  <img src="/3lowkee-logo-white.png" alt="" />
                </div>
                <div>
                  <p>NOW TUNED TO</p>
                  <h2>3 LowKee</h2>
                </div>
              </div>
              <p className="channel-description">
                FPS, horror, and fight games—with a community built for good
                energy and a little chaos.
              </p>
              <div className="channel-tags" aria-label="Channel categories">
                <span>LIVE</span>
                <span>GAMEPLAY</span>
                <span>COMMUNITY</span>
              </div>
              <Link
                className="primary-action primary-action--kick"
                href="/kick"
              >
                Explore Kick <ArrowRight aria-hidden="true" />
              </Link>
              <p className="microcopy">
                Watch live here, or enter the dedicated Kick page for the full
                channel view.
              </p>
            </aside>
          </div>

          <section className="kick-after-live" aria-label="Watch 3 LowKee after the live stream">
            <div className="kick-media-shelf">
              <div className="kick-shelf-heading">
                <div>
                  <p>WHEN THE LIVE ENDS</p>
                  <h2>Stream Videos</h2>
                </div>
                <a href="#watch">View all</a>
              </div>
              <div className="kick-media-row" aria-label="Recent stream videos">
                {videos.map((video, index) => (
                  <Button
                    className="kick-media-card"
                    type="button"
                    variant="ghost"
                    onClick={() => playOnSite(video)}
                    aria-label={`Play ${video.title} on this site`}
                    key={video.youtubeId}
                  >
                    <span className="kick-media-thumb">
                      <img src={video.image} alt="" />
                      <span className="kick-media-scrim" aria-hidden="true" />
                      <span className="kick-media-badge">{index === 0 ? "LATEST" : video.label}</span>
                      <span className="kick-media-play"><Play fill="currentColor" aria-hidden="true" /></span>
                      <span className="kick-media-watch">PLAY HERE</span>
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
            </div>

            <div className="kick-media-shelf">
              <div className="kick-shelf-heading">
                <div>
                  <p>SHORTER MOMENTS</p>
                  <h2>Popular Clips</h2>
                </div>
                <a href="https://kick.com/3lowkee" target="_blank" rel="noreferrer">
                  View on Kick <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <div className="kick-media-row kick-media-row--clips" aria-label="Popular 3 LowKee clips">
                {popularClips.map((video) => (
                  <Button
                    className="kick-media-card kick-media-card--clip"
                    type="button"
                    variant="ghost"
                    onClick={() => playOnSite(video)}
                    aria-label={`Play ${video.title} on this site`}
                    key={video.youtubeId}
                  >
                    <span className="kick-media-thumb">
                      <img src={video.image} alt="" />
                      <span className="kick-media-scrim" aria-hidden="true" />
                      <span className="kick-media-badge">{video.label}</span>
                      <span className="kick-media-play"><Play fill="currentColor" aria-hidden="true" /></span>
                      <span className="kick-media-watch">PLAY HERE</span>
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
            </div>
          </section>

          <div className="hero-footer">
            <span>SCROLL TO ENTER THE LIBRARY</span>
            <span className="hero-line" />
            <a href="#watch">
              Watch next <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="watch-section section-wrap" id="watch">
          <div className="section-heading">
            <div>
              <p className="section-kicker">THE 3 LOWKEE LIBRARY</p>
              <h2>Watch next.</h2>
            </div>
            <p>
              Long-form runs, horror reactions, and the clips worth running
              back.
            </p>
            <a
              className="text-action"
              href="https://www.youtube.com/@3lowkeeGaming"
              target="_blank"
              rel="noreferrer"
            >
              Full YouTube library <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="video-player-stage">
            <div className="video-embed">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                title={`Watch ${activeVideo.title} by 3 LowKee`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="video-stage-copy">
              <p><span className="live-dot" /> NOW PLAYING ON SITE</p>
              <span className="video-stage-label">{activeVideo.label}</span>
              <h3>{activeVideo.title}</h3>
              <strong>{activeVideo.subtitle}</strong>
              <p>
                Choose any episode below to keep watching without leaving
                3 LowKee&apos;s website.
              </p>
              <a href={activeVideo.href} target="_blank" rel="noreferrer">
                Open on YouTube <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="video-grid" aria-label="Choose a video to play">
            {videos.map((video, index) => (
              <Button
                type="button"
                variant="ghost"
                className={`video-card ${index === 0 ? "video-card--featured" : ""} ${activeVideo.youtubeId === video.youtubeId ? "video-card--active" : ""}`}
                onClick={() => setActiveVideo(video)}
                aria-pressed={activeVideo.youtubeId === video.youtubeId}
                aria-label={`Play ${video.title} on this page`}
                key={video.title}
              >
                <img src={video.image} alt="" />
                <span className="video-scrim" aria-hidden="true" />
                <span className="video-label">{video.label}</span>
                <span className="play-control">
                  <Play fill="currentColor" aria-hidden="true" />
                </span>
                <span className="video-copy">
                  <strong>{video.title}</strong>
                  <small>{video.subtitle}</small>
                </span>
              </Button>
            ))}
          </div>
        </section>

        <section className="genre-section" id="games">
          <div className="section-wrap">
            <div className="genre-heading">
              <p className="section-kicker">CHOOSE YOUR PRESSURE</p>
              <h2>Different games.<br />Same LowKee.</h2>
              <p>
                Categories are built as distinct chapters, so the page changes
                pace without losing the channel identity.
              </p>
            </div>

            <div className="genre-list">
              {categories.map((category) => (
                <article className={`genre-card ${category.className}`} key={category.title}>
                  <img className="genre-art" src={category.image} alt="" />
                  <div className="genre-number">{category.number}</div>
                  <div className="genre-copy">
                    <p>PICK A CATEGORY</p>
                    <h3>{category.title}</h3>
                    <span>{category.copy}</span>
                  </div>
                  <div className="genre-games">{category.games}</div>
                  <CirclePlay aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-mark">
            <div className="controller-aura" aria-hidden="true" />
            {createElement(
              "model-viewer",
              {
                className: "controller-model",
                src: "/dualsense-controller-web.glb",
                alt: "Interactive 3D PlayStation 5 DualSense controller",
                loading: "lazy",
                reveal: "auto",
                "camera-controls": "",
                "disable-zoom": "",
                "interaction-prompt": "none",
                "shadow-intensity": "1",
                "shadow-softness": ".85",
                exposure: "1.05",
                "environment-image": "neutral",
                "camera-orbit": "208deg 68deg 105%",
                "field-of-view": "28deg",
                "touch-action": "pan-y",
              },
              <div className="model-poster" slot="poster" aria-hidden="true">
                <Gamepad2 />
                <span>Loading controller</span>
              </div>,
            )}
            <span className="model-hint" aria-hidden="true">
              <Gamepad2 /> Drag to inspect
            </span>
          </div>
          <div className="about-copy">
            <p className="section-kicker">BEHIND THE CHANNEL</p>
            <h2>Here to play.<br />Built for community.</h2>
            <p>
              3 LowKee brings full playthroughs, quick reactions, and unfiltered
              gaming moments together in one place. The site keeps the live feed
              first, then makes every platform easier to explore.
            </p>
            <div className="about-notes">
              <span><Gamepad2 aria-hidden="true" /> Full playthroughs</span>
              <span><CirclePlay aria-hidden="true" /> Short reactions</span>
              <span><Radio aria-hidden="true" /> Live community</span>
            </div>
          </div>
        </section>

        <section className="social-section section-wrap" id="follow">
          <div className="social-heading">
            <div>
              <p className="section-kicker">FIND 3 LOWKEE EVERYWHERE</p>
              <h2>One creator.<br />Five ways in.</h2>
            </div>
            <p>
              Watch here, then follow or subscribe on the platform that fits
              you.
            </p>
          </div>

          <div className="social-grid">
            {platformKeys.map((key) => (
              <Link
                className={`social-card ${platforms[key].cardClass}`}
                href={`/${key}`}
                key={key}
              >
                <img className="social-backdrop" src={platforms[key].featureImage} alt="" />
                <span className="social-icon">
                  <img src={platforms[key].logo} alt="" />
                </span>
                <span className="social-name">{platforms[key].name}</span>
                <span className="social-handle">{platforms[key].handle}</span>
                <span className="social-action">
                  Explore {platforms[key].name} <ArrowRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />

      <nav className="mobile-dock" aria-label="Mobile navigation">
        <a href="#top"><span>01</span>Home</a>
        <a href="#live"><span className="live-dot" />Live</a>
        <a href="#watch"><span>03</span>Watch</a>
        <a href="#follow"><span>04</span>Platforms</a>
      </nav>

      <Script
        type="module"
        src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.3.1/dist/model-viewer.min.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
