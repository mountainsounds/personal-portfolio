const flight =
  "M0 168C55 146 143 64 103 41C71 23 50 111 129 84C166 71 184 36 218 17";

export default function SentMark() {
  return (
    <span className="sent-mark" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24">
        <path
          className="sent-mark__check"
          d="m4 12 5 5L20 6"
          pathLength="1"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <svg className="sent-mark__flight" viewBox="0 0 240 168">
        <defs>
          <path id="flight-path" d={flight} pathLength="1" />
          <mask
            id="trail-reveal"
            maskUnits="userSpaceOnUse"
            x="-5"
            y="0"
            width="250"
            height="178"
          >
            <use
              href="#flight-path"
              fill="none"
              stroke="white"
              strokeWidth="5"
              strokeDasharray="1"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="1"
                to="0"
                dur="1.1s"
                fill="freeze"
              />
            </use>
          </mask>
        </defs>
        <path
          d={flight}
          stroke="var(--rust)"
          strokeWidth="1.6"
          fill="none"
          strokeDasharray="3 6"
          strokeLinecap="round"
          mask="url(#trail-reveal)"
        />
        <g>
          <animateMotion dur="1.1s" rotate="auto" fill="freeze">
            <mpath href="#flight-path" />
          </animateMotion>
          <path fill="var(--accent)" d="M19 0-14-12-8 0-14 12Z" />
          <path fill="var(--rust)" d="M19 0-8 0-14 12Z" />
          <path fill="var(--paper)" d="M19 0-9-2-8 0Z" />
        </g>
      </svg>
    </span>
  );
}
