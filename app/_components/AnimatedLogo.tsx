"use client";

import { useState } from "react";
import styles from "./AnimatedLogo.module.css";

export default function AnimatedLogo() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className={styles.wrapper}>
      <svg
        viewBox="0 0 240 300"
        width={160}
        height={200}
        role="img"
        aria-label="Logo von Revenko Entertainment"
        className={playing ? `${styles.logo} ${styles.playing}` : styles.logo}
      >
        <rect width="240" height="300" fill="#000" />

        <g transform="translate(120 120) scale(0.85) translate(-120 -120)">
          <g className={styles.bow}>
            <g transform="rotate(-45 120 120)" stroke="#e6fbff" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M112 44 C148 56 166 88 166 120 C166 152 148 184 112 196" strokeWidth="6" />
              <line x1="112" y1="44" x2="112" y2="196" strokeWidth="1.5" />
              <line x1="120" y1="30" x2="120" y2="222" strokeWidth="3.5" />
              <path d="M120 12 L129 32 L111 32 Z" fill="#e6fbff" strokeWidth="2" />
              <path d="M112 212 L120 204 L128 212 M112 222 L120 214 L128 222" strokeWidth="3" />
            </g>
          </g>

          <g className={styles.sword}>
            <g transform="rotate(45 120 120)" strokeLinecap="round">
              <path d="M120 14 L130 34 L130 158 L110 158 L110 34 Z" fill="#e6fbff" />
              <line x1="90" y1="160" x2="150" y2="160" stroke="#e6fbff" strokeWidth="8" />
              <rect x="115" y="160" width="10" height="46" fill="#e6fbff" />
              <circle cx="120" cy="208" r="8" fill="#e6fbff" />
            </g>
          </g>
        </g>

        <g fill="#e6fbff" fontFamily="Arial, Helvetica, sans-serif" fontSize="24" fontWeight="700">
          <text x="39" y="228" className={styles.word}>Revenko</text>
          <text x="39" y="256" className={styles.word}>Entertainment</text>
        </g>
      </svg>

      <button type="button" className={styles.toggle} onClick={() => setPlaying(!playing)}>
        {playing ? "Animation anhalten" : "Animation abspielen"}
      </button>
    </div>
  );
}
