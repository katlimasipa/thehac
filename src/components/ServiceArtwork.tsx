import { useId } from "react";

export type ServiceKind = "bookkeeping" | "payroll" | "tax" | "registration";

const surfaces: Record<ServiceKind, [string, string]> = {
  bookkeeping: ["#39734f", "#17452e"],
  payroll: ["#d7e2c9", "#a9c2a2"],
  tax: ["#faf2df", "#dfcca0"],
  registration: ["#306b47", "#103b27"],
};

export default function ServiceArtwork({ kind }: { kind: ServiceKind }) {
  const id = "surface-" + useId().replace(/:/g, "");
  return (
    <svg className="service-artwork" viewBox="0 0 280 160" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="280" y2="160" gradientUnits="userSpaceOnUse">
          <stop stopColor={surfaces[kind][0]} /><stop offset="1" stopColor={surfaces[kind][1]} />
        </linearGradient>
      </defs>
      <path d="M0 0h280v160H0z" fill={`url(#${id})`} />
      {kind === "bookkeeping" && <>
        <g stroke="#b7cda6" strokeOpacity=".25">
          <path d="M0 119L280 30M0 127L280 38M0 135L280 46M0 143L280 54" />
        </g>
        <g className="art-moving">
          <g transform="rotate(-8 140 80)">
            <rect x="69" y="28" width="145" height="118" rx="3" fill="#103b27" />
            <rect x="64" y="23" width="145" height="118" rx="3" fill="#9db493" />
            <rect x="59" y="18" width="145" height="118" rx="3" fill="#e8ecd8" />
            <path d="M73 33h114" stroke="#ac8738" strokeWidth="2" />
            <g stroke="#779376" strokeOpacity=".65" strokeWidth=".8">
              <path d="M73 45h114M73 57h114M73 69h114M73 81h114M73 93h114M73 105h114M73 117h114M143 45v78M164 45v78" />
            </g>
            <g stroke="#376244" strokeWidth="2" strokeLinecap="round">
              <path d="M76 51h35m-35 12h51m-51 12h29m-29 12h43m-43 12h37m-37 12h52" />
            </g>
            <path d="M148 75h10m11 18h11m-32 18h10" stroke="#ac8738" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </>}
      {kind === "payroll" && <>
        <g stroke="#628262" strokeOpacity=".3">
          <path d="M0 28c68 0 77 96 140 96s72-96 140-96M0 38c68 0 77 96 140 96s72-96 140-96M0 48c68 0 77 96 140 96s72-96 140-96" />
        </g>
        <g className="art-moving">
          <circle cx="140" cy="78" r="60" stroke="#648565" strokeWidth="1" />
          <circle cx="140" cy="78" r="54" stroke="#648565" strokeDasharray="2 4" />
          <circle cx="140" cy="78" r="47" fill="#e9efdd" stroke="#628262" />
          <circle cx="140" cy="78" r="40" stroke="#a1b69a" />
          <g fill="#235a3c">
            <circle cx="140" cy="60" r="11" /><path d="M117 103c0-16 9-25 23-25s23 9 23 25z" />
          </g>
          <g fill="#a47e30" stroke="#d8e1c9" strokeWidth="2">
            <circle cx="87" cy="82" r="17" /><circle cx="193" cy="82" r="17" />
          </g>
          <g fill="#e9efdd">
            <circle cx="87" cy="77" r="4" /><path d="M79 90c0-6 3-9 8-9s8 3 8 9z" />
            <circle cx="193" cy="77" r="4" /><path d="M185 90c0-6 3-9 8-9s8 3 8 9z" />
          </g>
        </g>
      </>}
      {kind === "tax" && <>
        <path d="M0 128L280 32v128H0z" fill="#c8ad70" fillOpacity=".18" />
        <g className="art-moving">
          <circle cx="140" cy="80" r="65" stroke="#aa8a48" strokeOpacity=".7" />
          {Array.from({ length: 40 }, (_, index) => (
            <path key={index} d={index % 5 === 0 ? "M140 15v7" : "M140 15v3"}
              transform={`rotate(${index * 9} 140 80)`} stroke="#9e803e" strokeWidth="1" />
          ))}
          <circle cx="140" cy="80" r="52" fill="#ddc58d" />
          <path d="M140 28a52 52 0 0 1 47 30l-10 5a41 41 0 0 0-37-24z" fill="#276342" />
          <circle cx="140" cy="80" r="40" fill="#f6efd9" stroke="#bda66f" />
          <g stroke="#24603e" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M125 98l30-36" /><circle cx="126" cy="66" r="7" /><circle cx="154" cy="94" r="7" />
          </g>
        </g>
      </>}
      {kind === "registration" && <>
        <g stroke="#a6c19a" strokeOpacity=".28">
          <path d="M0 115L280 45M0 125L280 55M0 135L280 65M0 145L280 75" />
        </g>
        <g className="art-moving">
          <path d="M91 31h91v108H91z" fill="#376c4b" stroke="#8da985" />
          <path d="M84 25h91v108H84z" fill="#8fa985" />
          <path d="M77 19h91v108H77z" fill="#e6ead5" />
          <path d="M90 35h59" stroke="#ac8738" strokeWidth="2" />
          <path d="M90 48h61M90 58h48M90 68h57M90 78h39M90 88h35M90 98h30M90 108h25" stroke="#759174" strokeWidth="1.5" />
          <path d="M163 62l30 11v22c0 19-14 32-30 40-16-8-30-21-30-40V73z" fill="#a88032" />
          <path d="M163 68l24 9v18c0 15-11 26-24 33-13-7-24-18-24-33V77z" stroke="#e7cc87" strokeWidth="1" fill="none" />
          <path d="M151 96l9 9 17-20" stroke="#fff4d6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </>}
    </svg>
  );
}
