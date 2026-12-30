// Original campus illustration. Repeated bays and columns share one drawing.
export default function Campus() {
  return (
    <svg className="campus" viewBox="0 0 620 220" aria-hidden="true">
      <defs>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#ffdd88" />
          <stop offset="1" stopColor="#ffa85e" />
        </linearGradient>
        <g id="bay">
          <rect width="19" height="75" fill="#8ac4ac" />
          <path d="M4 65V19a5.5 5.5 0 0 1 11 0v46" fill="#18534a" />
          <path stroke="#83b5a1" d="M4 33h11M4 47h11M9.5 14v51" />
        </g>
        <g id="wing">
          <rect width="155" height="85" fill="#599c8b" />
          {Array.from({ length: 7 }, (_, i) => (
            <use key={i} href="#bay" x={i * 22} />
          ))}
          <path d="M-6 0h166l-18 -19H14Z" fill="#205c53" />
          <path d="M-6 1h166M0 77h155" stroke="#b8dac0" strokeWidth="5" />
        </g>
        <g id="tree">
          <path
            d="M0 0Q-25 0 -13 -55Q0 -110 13 -55Q25 0 0 0"
            fill="currentColor"
          />
          <path
            d="M0 8v-73M0 -22l9 -17M0 -36l-7 -11"
            stroke="#133f39"
            strokeWidth="2"
          />
        </g>
        <g id="bird">
          <path
            d="M0 0q8 0 11 6q3 -7 12 -8"
            stroke="#d1e8c8"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </defs>
      <circle cx="424" cy="116" r="99" fill="url(#sun)" />
      <path
        d="M0 211Q125 163 175 107T352 109Q494 132 620 34V220H0"
        fill="#347967"
      />
      <path d="M52 220Q122 97 235 137T510 112L620 71V220" fill="#215f54" />
      <g fill="#b0d5bf" opacity=".66">
        <path d="M126 89q8 -9 24 -8q19 -22 41 0l36 8Z" />
        <path d="M469 65l32 -5q18 -22 35 -4q17 -3 29 9Z" />
      </g>
      <use href="#bird" x="215" y="52" />
      <use href="#bird" transform="translate(244 38) scale(.7)" />
      <use href="#bird" transform="translate(184 43) scale(.6)" />
      <use href="#wing" x="117" y="136" />
      <use href="#wing" x="415" y="136" />
      <g transform="translate(340,0)">
        <path d="M0 55V8" stroke="#ffe197" strokeWidth="2" />
        <path d="M1 10q12 -4 26 3l-5 5l5 5q-14 -5 -26 -2" fill="#ffd784" />
        <path d="M-39 84q0 -34 39 -47q39 13 39 47Z" fill="#194e46" />
        <path
          d="M-38 83q2 -33 38 -46q-24 14 -23 46M0 37q25 14 25 46h-9q1 -30 -16 -46"
          fill="#5fa793"
        />
        <path d="M-42 79h84v28h-84Z" fill="#f4e6b8" />
        {[-33, -22, 22, 33].map((x) => (
          <rect
            key={x}
            x={x - 3}
            y="84"
            width="6"
            height="17"
            rx="3"
            fill="#18564a"
          />
        ))}
        <path d="M-77 117h154v90h-154Z" fill="#174940" />
        {[-65, -43, -21, 21, 43, 65].map((x) => (
          <g key={x} transform={"translate(" + x + ",123)"}>
            <path d="M-6 0H6L7 79H-7Z" fill="#f9eac3" />
            <path d="M2 1h4l1 78H2Z" fill="#adbf99" />
            <path d="M-9 5H9M-9 78H9" stroke="#edd9ab" strokeWidth="5" />
          </g>
        ))}
        <path d="M-11 201v-37a11 11 0 0 1 22 0v37" fill="#cd9251" />
        <path d="M-86 118L0 79L86 118V126H-86Z" fill="#f6e7bc" />
        <path d="M-66 115L0 86L66 115Z" fill="#b9c5a0" />
        <circle cy="104" r="10" fill="#255449" />
        <path d="M0 97v7l5 3" fill="none" stroke="#fff3ce" strokeWidth="2" />
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={-82 - i * 6}
            width={164 + i * 12}
            y={204 + i * 6}
            height="5"
            fill="#dfd5ae"
          />
        ))}
      </g>
      {[86, 118, 152, 182, 225, 458, 490, 535, 575, 606].map((x, i) => (
        <use
          key={x}
          href="#tree"
          transform={
            "translate(" +
            x +
            " 211) scale(" +
            [0.75, 1.35, 1.05, 0.65, 1.15, 0.95, 1.4, 0.85, 1.6, 1][i] +
            ")"
          }
          color={["#438975", "#0e443d", "#72a885"][i % 3]}
        />
      ))}
      <path
        d="M0 220q72 -28 110 -17q52 -39 91 -6q45 -13 60 23M418 220q20 -28 63 -19q40 -35 79 -7q33 -14 60 -13v39"
        fill="#103f38"
      />
    </svg>
  );
}
