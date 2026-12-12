export default function PrintingMap() {
  return (
    <div className="printing-map">
      <svg
        viewBox="0 0 720 560"
        role="img"
        aria-label="Stylized map showing Maryville Building on Delgado Street, Iloilo City"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect className="print-map__bg" width="720" height="560" />

        <g className="print-map__blocks">
          <rect x="18" y="18" width="96" height="64" />
          <rect x="128" y="18" width="128" height="46" />
          <rect x="270" y="18" width="104" height="72" />
          <rect x="388" y="18" width="140" height="52" />
          <rect x="542" y="18" width="160" height="76" />
          <rect x="18" y="104" width="78" height="92" />
          <rect x="110" y="96" width="130" height="56" />
          <rect x="254" y="106" width="118" height="82" />
          <rect x="386" y="92" width="92" height="64" />
          <rect x="492" y="108" width="104" height="74" />
          <rect x="610" y="110" width="92" height="86" />
          <rect x="18" y="238" width="96" height="76" />
          <rect x="128" y="226" width="86" height="56" />
          <rect x="228" y="214" width="124" height="92" />
          <rect x="366" y="224" width="106" height="68" />
          <rect x="486" y="212" width="112" height="82" />
          <rect x="612" y="220" width="90" height="68" />
          <rect x="18" y="350" width="112" height="78" />
          <rect x="144" y="342" width="96" height="62" />
          <rect x="254" y="332" width="130" height="92" />
          <rect x="398" y="338" width="96" height="70" />
          <rect x="508" y="330" width="104" height="86" />
          <rect x="626" y="342" width="76" height="64" />
          <rect x="18" y="462" width="140" height="80" />
          <rect x="172" y="448" width="86" height="70" />
          <rect x="272" y="456" width="116" height="86" />
          <rect x="402" y="446" width="108" height="70" />
          <rect x="524" y="454" width="90" height="88" />
          <rect x="628" y="462" width="74" height="80" />
        </g>

        <g className="print-map__streets">
          <path d="M0 92H720" />
          <path d="M0 214H720" />
          <path d="M0 330H720" />
          <path d="M0 446H720" />
          <path d="M112 0V560" />
          <path d="M244 0V560" />
          <path d="M378 0V560" />
          <path d="M494 0V560" />
          <path d="M614 0V560" />
        </g>

        <g className="print-map__street-lines">
          <path d="M0 92H720" />
          <path d="M0 214H720" />
          <path d="M0 330H720" />
          <path d="M0 446H720" />
          <path d="M112 0V560" />
          <path d="M244 0V560" />
          <path d="M378 0V560" />
          <path d="M494 0V560" />
          <path d="M614 0V560" />
        </g>

        <path className="print-map__route" d="M0 292H720" />
        <path className="print-map__route" d="M540 0V560" />
        <path className="print-map__route-thin" d="M0 146H540" />
        <path className="print-map__route-thin" d="M244 146V560" />

        <circle className="print-map__circle" cx="360" cy="282" r="150" />

        <g className="print-map__marker" transform="translate(360 282)">
          <path d="M0-42c-14 0-25 11-25 25 0 18 25 45 25 45s25-27 25-45c0-14-11-25-25-25Z" />
          <circle className="print-map__marker-dot" cx="0" cy="-17" r="9" />
        </g>

        <rect
          className="print-map__pin-label-bg"
          x="292"
          y="300"
          width="136"
          height="28"
        />
        <text className="print-map__pin-label" x="360" y="319" textAnchor="middle">
          MARYVILLE
        </text>

        <text className="print-map__label" x="24" y="282">
          DELGADO STREET
        </text>
        <text
          className="print-map__label"
          x="392"
          y="80"
          transform="rotate(-90 392 80)"
        >
          QUEZON STREET
        </text>
        <text className="print-map__label" x="512" y="410">
          VALERIA STREET
        </text>
        <text
          className="print-map__label"
          x="94"
          y="430"
          transform="rotate(-90 94 430)"
        >
          MABINI STREET
        </text>
        <text className="print-map__label print-map__label--small" x="566" y="520">
          ILOILO CITY
        </text>
      </svg>
    </div>
  );
}
