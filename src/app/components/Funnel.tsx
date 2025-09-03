"use client";

import React, { useRef, useEffect } from "react";

interface Props {
  className?: string;
}

export default function Funnel({ className = "" }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const svgPath = "M0 8.13672C187.89 8.1369 275.229 203.366 480 203.366";

  useEffect(() => {
    const path = pathRef.current;
    if (path) {
      const length = path.getTotalLength();

      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.getBoundingClientRect();
      path.style.transition = 'stroke-dashoffset 2s ease-in-out';
      path.style.strokeDashoffset = '0';
    }
  }, []);

  return (
    <div className="w-fit h-fit flex justify-center items-center">
      <p className='absolute top-16 md:top-8 left-8 md:left-4 bg-white text-violet-600 rounded-full py-2 px-3 font-medium text-sm'>250lbs</p>
      <p className='absolute -bottom-4 md:-bottom-11 right-8 md:right-5 bg-white text-violet-600 rounded-full py-2 px-3 font-medium text-sm'>170lbs</p>
      <p className="absolute bottom-14 md:bottom-8 right-9 md:right-8 font-medium text-sm "> Goal<br />weight</p>
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 480 212"
        fill="none"
        className="w-[380px] h-[212px] md:w-[480px]"
      >
        <g filter="url(#filter0_f_98_960)">
          <path ref={pathRef} id="graph-path" d={svgPath} stroke="url(#paint0_radial_98_960)" strokeWidth="4.40367" strokeLinecap="round" />
        </g>
        <defs>
          <filter id="filter0_f_98_960" x="-8.07468" y="0.0620341" width="496.149" height="211.376" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.93578" result="effect1_foregroundBlur_98_960" />
          </filter>
          <radialGradient id="paint0_radial_98_960" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(240 115.008) scale(240 324.07)">
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
