"use client";

import { useEffect, useState } from "react";

type Props = {
  targetDate: number;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function calculateTime(targetDate: number): TimeLeft {
  const difference = targetDate - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function CountdownTimer({ targetDate }: Props) {
  const [mounted, setMounted] = useState(false);

  const [time, setTime] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);

    const update = () => {
      setTime(calculateTime(targetDate));
    };

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  if (!mounted) {
    return (
      <div className="grid grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-white/10 bg-white/[0.03] py-4 text-center"
          >
            <h2 className="text-2xl font-bold text-white">00</h2>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-gray-500">
              --
            </p>
          </div>
        ))}
      </div>
    );
  }

  const items = [
    { value: String(time.days).padStart(2, "0"), label: "Days" },
    { value: String(time.hours).padStart(2, "0"), label: "Hours" },
    { value: String(time.minutes).padStart(2, "0"), label: "Minutes" },
    { value: String(time.seconds).padStart(2, "0"), label: "Seconds" },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-white/10 bg-white/[0.04] py-4 text-center backdrop-blur-xl transition duration-300 hover:border-red-500/40 hover:bg-red-500/10"
        >
          <h2 className="text-3xl font-extrabold text-white">
            {item.value}
          </h2>

          <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-gray-400">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}