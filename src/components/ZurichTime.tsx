import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });

/** The design's own time in the built page, the real one in Zürich as soon as the page runs. */
export function ZurichTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("14:57 CET");
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()).replace("GMT+1", "CET").replace("GMT+2", "CEST"));
    tick();
    const timer = setInterval(tick, 10_000);
    return () => clearInterval(timer);
  }, []);
  return <p className={`t-mono whitespace-nowrap text-stone ${className}`}>Zürich · {time}</p>;
}
