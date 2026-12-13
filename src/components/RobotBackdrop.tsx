import './RobotBackdrop.css'

/* All joints are drawn around the origin. Rotating a group moves everything
   downstream of that bearing, including the gripper. */
function Bearing({ radius }: { radius: number }) {
  return <use href="#arm-bearing" transform={`scale(${radius / 50})`} />
}

function BearingDetail() {
  return (
    <g id="arm-bearing">
      <circle r="50" fill="white" />
      <circle r="46" className="arm-fine" />
      <circle r="40" fill="url(#arm-cap)" />
      <circle r="36" className="arm-fine" />
      <circle r="29" className="arm-fine" strokeDasharray="1 3.55" />
      <circle r="21" className="arm-fine" fill="white" />
      <circle r="16" />
      <path d="M-8 0H8M0-8V8" className="arm-fine" />
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <g key={angle} transform={`rotate(${angle})`}>
          <circle cx="43" r="2" fill="white" className="arm-fine" />
          <path d="M34-2H37V2H34Z" className="arm-accent" />
        </g>
      ))}
    </g>
  )
}

/* Concentric construction lines, travel limits and angle graduations. */
function Sweep({ radius, angle }: { radius: number; angle: number }) {
  return <use href="#arm-sweep" transform={`rotate(${angle}) scale(${radius / 100})`} />
}

function SweepDetail() {
  return (
    <g id="arm-sweep" className="arm-guides">
      <circle r="100" strokeDasharray="3 5" />
      <path d="M-100 0 A100 100 0 0 1 71 -71 M-82 0 A82 82 0 0 1 58 -58" />
      {Array.from({ length: 28 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 5})`} d={i % 3 ? 'M-100 0h5' : 'M-105 0h14'} />
      ))}
      <path d="M-116 0H-58M42-42L82-82M-8 0H8M0-8V8" />
      <path className="arm-accent" d="M-96-28a100 100 0 0 1 25-43" />
    </g>
  )
}

function LinkTube({ length, width }: { length: number; width: number }) {
  return (
    <g transform={`scale(${length / 300} ${width / 60})`}>
      <path fill="url(#arm-tube)" d="M0-26H300V26H0Z" />
      <path className="arm-fine" d="M0-19H300M0 20H300M0 16H300" />
      {[false, true].map(reverse => (
        <g key={String(reverse)} transform={reverse ? 'translate(300) scale(-1 1)' : undefined}>
          <path fill="white" d="M0-35H40Q47-35 52-29L61-28V28L52 29Q47 35 40 35H0Z" />
          <path fill="url(#arm-hatch)" d="M61-28H73V28H61Z" />
          <path className="arm-fine" d="M51-29V29M79-26V26M85-26V26M40-28H47M40 28H47" />
        </g>
      ))}
    </g>
  )
}

function ParallelGripper() {
  return (
    <g>
      <rect x="16" y="-21" width="30" height="42" fill="url(#arm-tube)" />
      <path d="M28-24H36V24H28Z" fill="url(#arm-hatch)" />
      <path fill="white" d="M42-32L48-38H77L82-33V33L77 38H48L42 32Z" />
      <path className="arm-fine" d="M49-37V37M74-37V37M53-18H70V18H53Z" />
      <rect x="59" y="-10" width="5" height="20" className="arm-accent" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(1 ${side})`}>
          <circle cx="62" cy="28" r="3" />
          <g className="jaw">
            <path fill="white" d="M82 9H95V18L106 23H132V37H105L94 31H82Z" />
            <path className="arm-fine" d="M94 18V31M106 24V37M109 30H128" />
            <path fill="url(#arm-hatch)" d="M110 18H133V23H110Z" />
            <circle cx="89" cy="24" r="2.5" />
          </g>
        </g>
      ))}
    </g>
  )
}

function CollaborativeArm() {
  return (
    <svg className="arm-layout cobot" viewBox="0 0 332 708" focusable="false">
      <defs>
        <BearingDetail />
        <SweepDetail />
        <linearGradient id="arm-cap" x2="0.3" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="var(--arm-cap)" />
        </linearGradient>
        <linearGradient id="arm-tube" x2="0" y2="1">
          <stop stopColor="var(--arm-metal)" />
          <stop offset=".32" stopColor="white" />
          <stop offset=".8" stopColor="var(--arm-metal)" />
          <stop offset="1" stopColor="var(--arm-shadow)" />
        </linearGradient>
        <pattern id="arm-hatch" patternUnits="userSpaceOnUse" width="6" height="6">
          <rect width="6" height="6" stroke="none" fill="white" />
          <path d="M-1 1L1-1M0 6L6 0M5 7L7 5" className="arm-fine" />
        </pattern>
      </defs>

      <g className="arm-guides">
        <path d="M0 262H193M0 540H298M162 704V431M221 32V237M30 123H320M26 652H319" strokeDasharray="15 5 2 5" />
        <path d="M41 123H8V540H41M2 130L14 116M2 269L14 255M2 547L14 533M295 540V652M287 548L303 532M287 660L303 644" />
        <path d="M64 122H80M72 114V130M283 397H301M292 388V406M28 468H46M37 459V477" />
        <path d="M-8 448A275 275 0 0 1 326 38M194 230A124 124 0 0 1 281 383" strokeDasharray="5 7" />
      </g>
      <g transform="translate(72 262)"><Sweep radius={107} angle={-26} /></g>
      <g transform="translate(162 540)"><Sweep radius={101} angle={88} /></g>
      <g transform="translate(162 540)">
        <path fill="white" d="M-65 112V99L-54 91V39L-44 28V0H44V28L54 39V91L65 99V112Z" />
        <path fill="url(#arm-cap)" d="M-54 54H54V78H-54Z" />
        <path className="arm-fine" d="M-54 46H54M-54 61H54M-54 86H54M-55 91H55M-64 99H64M-38 100V112M38 100V112" />
        <rect x="-22" y="101" width="44" height="10" fill="url(#arm-hatch)" />
        <g transform="rotate(-108)"><LinkTube length={292} width={57} /></g>
        <Bearing radius={50} />
      </g>

      <g className="arm-fine">
        <path d="M218 346H324M252 346V342H262V334H282V342H292V346" />
        <path fill="url(#arm-hatch)" d="M228 346H316V352H228Z" />
        <path d="M272 352V384M253 362H291" strokeDasharray="5 4" />
      </g>
      <g transform="translate(72 262)">
        <g className="elbow">
          {/* The workpiece rests at the gripper's closed position, 10° ahead
              of the open arm. Once the jaws close it follows the elbow. */}
          <g className="workpiece" transform="rotate(10)">
            <g transform="translate(186 -95) rotate(80) translate(121.5 0)">
              <path fill="var(--arm-accent)" d="M-12-7L-9-10H9L12-7V7L9 10H-9L-12 7Z" />
              <circle r="4" fill="white" className="arm-fine" />
            </g>
          </g>
          <g transform="rotate(-43)"><LinkTube length={204} width={46} /></g>
          <g transform="translate(149 -139)">
            <g transform="rotate(50)">
              <rect x="0" y="-24" width="58" height="48" fill="url(#arm-tube)" />
              <path d="M25-25V25M33-25V25" />
            </g>
            <g transform="translate(37 44)">
              <g transform="rotate(80)"><ParallelGripper /></g>
              <Bearing radius={26} />
            </g>
            <Bearing radius={32} />
          </g>
        </g>
        <Bearing radius={40} />
      </g>
    </svg>
  )
}

function ServoClaw() {
  return (
    <g>
      <path d="M0-32L40-32L48-24V24L40 32H0Z" fill="white" />
      <rect x="18" y="-25" width="23" height="50" fill="url(#arm-cap)" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(1 ${side})`}>
          <g className="servo-finger">
            <path fill="white" d="M17 9L38 5L82 32L116 29L148 16L155 30L122 48L80 53L37 30L17 28Z" />
            <path className="arm-fine" d="M35 17L80 43L119 38L143 27M84 33V52M117 31L121 47" />
            <path fill="url(#arm-hatch)" d="M125 25L147 15L143 8L122 18Z" />
            <circle cx="93" cy="43" r="3" />
            <circle cx="111" cy="41" r="3" />
          </g>
          <circle cx="31" cy="17" r="9" fill="white" />
          <circle cx="31" cy="17" r="4" />
        </g>
      ))}
    </g>
  )
}

function ServoArm() {
  return (
    <svg className="arm-layout servo" viewBox="0 0 332 708" focusable="false">
      <g className="arm-guides">
        <path d="M12 354H319M110 148V537M22 125H332M117 438H330M242 19V612" strokeDasharray="14 5 2 5" />
        <path d="M105 125H115M110 120V130M57 464H83M70 451V477M303 354V125M296 132L310 118M296 361L310 347" />
        <path d="M15 215A244 244 0 0 0 345 547M24 589A177 177 0 0 0 291 505" strokeDasharray="5 7" />
      </g>
      <g transform="translate(242 125)"><Sweep radius={107} angle={18} /></g>
      <g transform="translate(242 125)">
        <g transform="rotate(-57)">
          <path fill="white" d="M0-44H64L91-34H195V34H91L64 44H0Z" />
          <path className="arm-fine" d="M20-34H65L90-24H190M20 34H65L90 24H190M74-39V39M84-36V36" />
          <rect x="60" y="-15" width="120" height="30" rx="8" fill="url(#arm-hatch)" />
        </g>
        <g className="forearm">
          <g transform="translate(-132 229)"><Sweep radius={91} angle={-61} /></g>
          <g transform="rotate(120)">
            <g fill="none">
              <path d="M15-33C75-125 171-13 247-40Q289-58 312-16" />
              <path d="M18-30C78-117 171-8 247-34Q288-51 307-13" />
            </g>
            <path fill="white" d="M0-43H53L83-30H191L218-40H265V40H218L191 30H83L53 43H0Z" />
            <path className="arm-fine" d="M40-35H55L80-23H195L219-32H242M40 35H55L80 23H195L219 32H242" />
            <path d="M62-10L78-15H194L211-10V10L194 15H78L62 10Z" fill="url(#arm-hatch)" />
            <path className="arm-fine" d="M98-30V30M105-30V30M173-30V30M180-30V30" />
            {[52, 219].map(x => (
              <g key={x} transform={`translate(${x})`}>
                <circle cy="-23" r="3" /><circle cy="23" r="3" />
              </g>
            ))}
          </g>
          <g transform="translate(-132 229)">
            <g className="servo-elbow">
              <g transform="rotate(75)">
                <path d="M0-33H46L60-27H88V27H60L46 33H0Z" fill="url(#arm-tube)" />
                <path d="M43-33V33M54-29V29M63-27V27" className="arm-fine" />
              </g>
              <g transform="translate(23 85)">
                <g className="servo-wrist"><ServoClaw /></g>
                <Bearing radius={29} />
              </g>
            </g>
            <rect x="-42" y="-39" width="84" height="78" rx="9" fill="white" transform="rotate(30)" />
            <Bearing radius={35} />
          </g>
        </g>
        <rect x="-52" y="-50" width="104" height="100" rx="11" transform="rotate(30)" fill="white" />
        <Bearing radius={46} />
      </g>
    </svg>
  )
}

export function RobotBackdrop() {
  return (
    <div className="robot-backdrop" aria-hidden="true">
      <CollaborativeArm />
      <ServoArm />
    </div>
  )
}
