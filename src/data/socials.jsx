// lucide-react dropped brand/logo icons in recent major versions, so these
// social glyphs are drawn by hand as simple inline SVGs.

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M14 13.5h2.5l1-4H14V7.5c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 15.95 2 14.67 2 11.9 2 10 3.66 10 6.7V9.5H7v4h3V22h4z" />
  </svg>
)

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21.6 7.2s-.21-1.5-.86-2.16c-.82-.87-1.74-.87-2.16-.92C15.64 4 12 4 12 4h-.01s-3.63 0-6.57.12c-.42.05-1.34.05-2.16.92C2.6 5.7 2.4 7.2 2.4 7.2S2.18 8.95 2.18 10.7v1.59c0 1.75.22 3.5.22 3.5s.2 1.5.85 2.16c.82.9 1.9.87 2.38.97C7.4 18.96 12 19 12 19s3.64-.01 6.58-.13c.42-.06 1.34-.06 2.16-.97.65-.66.86-2.16.86-2.16s.22-1.75.22-3.5V10.7c0-1.75-.22-3.5-.22-3.5zM9.96 14.3V8.9l5.2 2.71-5.2 2.69z" />
  </svg>
)

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const TwitchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4 2 2 6.5v13h5V22l3.5-2.5H14L21 13V2H4zm15 10-3.5 3.5h-3.5L9 18.5V15.5H5.5V3.5h13.5V12z" />
    <rect x="13" y="6.5" width="2" height="5" />
    <rect x="8.5" y="6.5" width="2" height="5" />
  </svg>
)

export const socials = [
  {
    name: 'Instagram',
    handle: '@futbolclubpodcast',
    url: 'https://instagram.com/futbolclubpodcast',
    Icon: InstagramIcon,
  },
  {
    name: 'X',
    handle: '@FCPodcast_',
    url: 'https://x.com/FCPodcast_',
    Icon: XIcon,
  },
  {
    name: 'Facebook',
    handle: '@FCPodcast',
    url: 'https://facebook.com/FCPodcast',
    Icon: FacebookIcon,
  },
  {
    name: 'YouTube',
    handle: 'FCPodcast_1',
    url: 'https://youtube.com/@FCPodcast_1',
    Icon: YoutubeIcon,
  },
  {
    name: 'Twitch',
    handle: 'danieldanolo',
    url: 'https://twitch.tv/danieldanolo',
    Icon: TwitchIcon,
  },
]
