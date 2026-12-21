"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ease } from "../ui";

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--:--"}</span>;
}

export default function ContactDetails() {
  const cards = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Studio", value: site.city },
    { label: "Hours", value: site.hours },
    { label: "Local time in Jabalpur", value: <LocalTime /> },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => {
          const inner = (
            <>
              <p className="text-xs uppercase tracking-[0.2em] text-mist">{c.label}</p>
              <p className="mt-4 break-words text-lg font-medium md:text-xl">{c.value}</p>
            </>
          );
          return (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
              className="bg-ink-900"
            >
              {c.href ? (
                <a href={c.href} className="block h-full p-8 transition-colors hover:bg-ink-800 hover:text-ember">
                  {inner}
                </a>
              ) : (
                <div className="h-full p-8">{inner}</div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
