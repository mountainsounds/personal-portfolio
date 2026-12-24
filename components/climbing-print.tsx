import Image from "next/image";

import climber from "@/public/on-the-rock.png";

const print = {
  src: climber,
  sizes: "(max-width: 740px) 100vw, (max-width: 1340px) 50vw, 670px",
};

function NightSky() {
  return (
    <svg className="sky" viewBox="0 0 1536 1024" aria-hidden="true">
      <defs>
        {/* Cool the white paper to slate while keeping the vermilion rope and shirt warm. */}
        <filter id="moonlight" colorInterpolationFilters="sRGB">
          <feColorMatrix
            values="1.24 -.35 -.29 0 .015
                                  .16  .60 -.06 0 .035
                                 -.17  .29  .64 0 .07
                                    0    0    0 1 0"
          />
        </filter>
        <radialGradient id="halo">
          <stop stopColor="#ffda92" stopOpacity=".24" />
          <stop offset=".44" stopColor="#ffdcab" stopOpacity=".075" />
          <stop offset="1" stopColor="#fbe7bf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="moon" x2=".45" y2="1">
          <stop stopColor="#fff5ce" />
          <stop offset="1" stopColor="#ffd088" />
        </linearGradient>
        <path id="star" d="M0-13Q1-1 9 0 1 1 0 13-1 1-9 0-1-1 0-13Z" />
        <linearGradient id="trail">
          <stop stopColor="#ffe7b1" />
          <stop offset="1" stopColor="#fff2dd" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fade">
          <stop stopColor="black" />
          <stop offset=".4" stopColor="white" />
          <stop offset=".8" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <mask id="flight">
          <rect x="548" y="30" width="440" height="270" fill="url(#fade)" />
        </mask>
      </defs>
      <g className="stars" fill="#ffedc9">
        <use href="#star" x="195" y="237" />
        <use href="#star" x="650" y="309" />
        <use href="#star" x="823" y="138" />
        <path
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          d="M121 355h.1M264 136h.1M334 280h.1M399 82h.1M554 345h.1M552 117h.1M696 207h.1M725 396h.1M955 151h.1"
        />
        <path
          stroke="#b8cfe8"
          strokeWidth="3.4"
          strokeLinecap="round"
          d="M84 279h.1M151 212h.1M211 331h.1M280 225h.1M268 300h.1M327 107h.1M362 378h.1M468 75h.1M611 171h.1M622 424h.1M637 257h.1M667 106h.1M708 162h.1M735 300h.1M745 74h.1M753 227h.1M825 250h.1M796 400h.1M892 180h.1M897 84h.1M1024 96h.1"
        />
      </g>
      <g className="moon">
        <circle cx="443" cy="219" r="218" fill="url(#halo)" />
        <path
          fill="url(#moon)"
          d="M457 124a98 98 0 1 0 79 140 88 88 0 0 1-79-140Z"
        />
        <path
          fill="#b9804b"
          opacity=".18"
          d="M369 218a8 8 0 1 0 2 0ZM397 274a12 10 0 1 0 1 0ZM423 288a5 6 0 1 0 1 0ZM381 194a5 5 0 1 0 1 0Z"
        />
      </g>
      <g mask="url(#flight)">
        <g className="meteor">
          <path d="m0 0 204-89L1 4Z" fill="url(#trail)" />
          <circle cx="1" cy="2" r="3.5" fill="#fff2d7" />
        </g>
      </g>
    </svg>
  );
}

export default function ClimbingPrint() {
  return (
    <div className="hero__art">
      <Image
        {...print}
        className="day-print"
        alt="A climber in a red shirt reaches up a granite ridge. The orange rope runs through an alpine draw on a cam below him."
        preload
      />
      <div className="sunset" aria-hidden="true">
        <Image {...print} className="sun" alt="" loading="eager" />
      </div>
      <NightSky />
      <Image {...print} className="night-print" alt="" loading="eager" />
    </div>
  );
}
