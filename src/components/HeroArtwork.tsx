export default function HeroArtwork() {
  return (
    <svg className="hero-artwork" viewBox="0 0 720 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hero-base" x1="0" y1="0" x2="720" y2="560" gradientUnits="userSpaceOnUse">
          <stop stopColor="#668c65" /><stop offset=".5" stopColor="#286a49" /><stop offset="1" stopColor="#103b27" />
        </linearGradient>
        <linearGradient id="hero-plane" x1="260" y1="0" x2="720" y2="560" gradientUnits="userSpaceOnUse">
          <stop stopColor="#347951" /><stop offset="1" stopColor="#103b27" />
        </linearGradient>
      </defs>
      <path d="M0 0h720v560H0z" fill="url(#hero-base)" />
      <g className="hero-plane-layer">
        <path d="M206 -28h550v620z" fill="url(#hero-plane)" />
        <path d="M206 -28h11l539 605v13z" fill="#c8a45b" />
        <path d="M420 -28h336v378z" fill="#123b29" fillOpacity=".7" />
        <path d="M420 -28h3l333 374v4z" fill="#e0bd74" />
        <g stroke="#c5d7ad" strokeOpacity=".4" strokeWidth="1">
          <path d="M239 -28l517 580" /><path d="M255 -28l501 562" />
          <path d="M271 -28l485 544" /><path d="M287 -28l469 526" />
          <path d="M303 -28l453 508" />
        </g>
        <path className="hero-trace" pathLength="1" d="M211 -28l545 612" stroke="#f0d38a" strokeWidth="2" fill="none" />
        <path className="hero-contour" pathLength="1" d="M326 -28l430 482" stroke="#e2bd70" strokeOpacity=".7" strokeWidth="1" fill="none" />
      </g>
    </svg>
  );
}
