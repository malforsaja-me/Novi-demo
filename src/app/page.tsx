'use client';
import React, { useEffect, useRef } from 'react';
import './globals.css';
import Image from 'next/image';
import Funnel from "./components/Funnel";
import { playfairDisplay, syne } from './utils/fonts';

export default function Home() {
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-violet-600 to-violet-700 flex items-center justify-center p-6"
    >
      <div className="w-full max-w-xl flex flex-col gap-8 text-white overflow-hidden">
        <header className="flex items-center justify-between w-full">
          <Image
            src="/material-symbols.svg"
            alt="material-symbols"
            width={20}
            height={20}
            className="justify-self-center cursor-pointer"
          />
          <div className="flex-1 text-center">
            <Image
              src="/logo.svg"
              alt="Goal weight star"
              width={86}
              height={24}
              className="justify-self-center"
            />
          </div>
        </header>

        <div className="w-full h-[1px] bg-white/20 rounded-full">
          <div className="h-1 w-1/4 bg-white rounded-full"></div>
        </div>

        <div className="flex flex-col gap-6 items-center justify-center">
          <p className="text-6xl md:text-7xl font-light lining-nums font-[syne] ">
            170 <span className={`text-5xl opacity-70 align-top ${playfairDisplay.className}`}>lbs</span>
          </p>
          <p className="text-2xl md:text-3xl font-medium">is achievable with Novi</p>

          <div className="relative w-full h-[400px] rounded-4xl border-3 border-white/35 bg-gradient-to-b from-white/[.08] to-white/[.02]">
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-fit">
              <Funnel />
            </div>

            <img
              src="/background.svg"
              alt="Goal weight star"
              className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 h-[260px] md:w-auto md:h-auto"
            />
          </div>

          <p className="text-base font-light opacity-60">
            Novi's prescription program is scientifically proven to help you reach your goal weight 58.5% faster.
          </p>
        </div>

        <button className="w-full text-black-800 bg-white text-novi-purple font-semibold py-3 px-12 rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-95 flex justify-center items-center gap-2">
          Next
          <Image
            src={"/right-arrow.svg"}
            alt="arrow-right"
            width={16}
            height={16}
            className="justify-self-center"
          />
        </button>
      </div>
    </div>
  );
}
