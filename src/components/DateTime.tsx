import { useEffect, useState } from "react";
import { LucideMoon, LucideSun } from "lucide-react";

export function DateTime() {
  const [hours, setHours] = useState("12");
  const [minutes, setMinutes] = useState("00");
  const [amPm, setAmPm] = useState("AM");

  function fetchTime() {
    // TODO: Replace with QuickShell bridge call
    // window.fabric.bridge.formatTimeString("%I %M %p")
    const now = new Date();
    const h = now.getHours() % 12 || 12;
    const m = now.getMinutes();
    const ap = now.getHours() >= 12 ? "PM" : "AM";
    setHours(h.toString().padStart(2, "0"));
    setMinutes(m.toString().padStart(2, "0"));
    setAmPm(ap);
  }

  useEffect(() => {
    const id = setInterval(fetchTime, 1000);
    fetchTime();

    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-row items-center bg-background h-full px-3 border-[1px] rounded-[2px] border-primary/40">
      {hours}
      <span className="m-1.5">
        {amPm === "PM" ? (
          <LucideMoon className="stroke-2 stroke-primary" size={20} />
        ) : (
          <LucideSun className="stroke-2 stroke-primary" size={20} />
        )}
      </span>
      {minutes}
    </div>
  );
}
