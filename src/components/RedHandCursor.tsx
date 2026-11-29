import React, { useEffect, useRef, useState } from 'react';

interface RedHandCursorProps {
  active: boolean;
  isGrabbing: boolean;
}

export const RedHandCursor: React.FC<RedHandCursorProps> = ({
  active,
  isGrabbing,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [overInput, setOverInput] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(coarse);
  }, []);

  useEffect(() => {
    if (!active || isTouch) {
      document.body.classList.remove('cursor-hand-active');
      return;
    }

    document.body.classList.add('cursor-hand-active');

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      const inInput =
        !!target &&
        ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName.toUpperCase());
      setOverInput(inInput);
      setVisible(!inInput);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);
    const onMouseLeave = () => setVisible(false);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.body.classList.remove('cursor-hand-active');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [active, isTouch]);

  if (!active || isTouch || !visible || overInput) return null;

  const pinched = isPressed || isGrabbing;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform"
      style={{
        marginLeft: '-14px',
        marginTop: '-10px',
      }}
    >
      <div
        className={`transition-transform duration-100 ease-out ${
          pinched ? 'scale-90 -rotate-6' : 'scale-100 rotate-0'
        }`}
      >
        {pinched ? (
          /* Pinched / Grabbing Cartoon Gloved Hand */
          <svg
            width="38"
            height="38"
            viewBox="0 0 40 40"
            fill="none"
            className="drop-shadow-[0_4px_6px_rgba(28,24,21,0.32)]"
          >
            <path
              d="M14 13 C14 9, 19 8, 21 12 L22 14 C23 10, 28 10, 28 14 L28 16 C30 13, 34 14, 33 19 L31 27 C30 32, 25 35, 19 35 C13 35, 10 31, 10 25 L10 19 C10 16, 12 15, 14 16 Z"
              fill="#E8382A"
              stroke="#1C1815"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M14 18 C11 19, 10 23, 14 25 L19 25 C21 25, 22 22, 19 20 Z"
              fill="#FF6659"
              stroke="#1C1815"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M16 29 H24" stroke="#1C1815" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : (
          /* Open Flat Cartoon Gloved Hand */
          <svg
            width="40"
            height="40"
            viewBox="0 0 42 42"
            fill="none"
            className="drop-shadow-[0_5px_7px_rgba(28,24,21,0.28)]"
          >
            <path
              d="M14 19 V9 C14 6.5, 18 6.5, 18 9 V17 M18 16 V6 C18 3.5, 22 3.5, 22 6 V16 M22 16 V7.5 C22 5, 26 5, 26 7.5 V17 M26 17 V11 C26 8.5, 30 8.5, 30 11 V23 C30 30, 25 35, 19 35 C13 35, 9 30, 9 24 V20 C9 17.5, 12.5 17, 14 19 Z"
              fill="#E8382A"
              stroke="#1C1815"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Glove knuckle lines */}
            <path d="M16 25 V29 M20 24 V29 M24 25 V29" stroke="#1C1815" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          </svg>
        )}
      </div>
    </div>
  );
};
