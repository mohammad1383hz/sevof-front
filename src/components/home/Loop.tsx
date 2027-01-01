import React, { useEffect, useRef, useState } from "react";
import DotFigure from "./DotFigure";
import type { Glyph } from "./dots";
import { formatNumber, t } from "../../i18n";

const GLYPH_ORDER: Glyph[] = ["find", "write", "publish", "refresh"];

/** The four things Sevof repeats. The figure stays put and redraws itself as each step is read. */
const Loop: React.FC = () => {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(Number((entry.target as HTMLElement).dataset.index))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how" aria-labelledby="how-title" className="home-section">
      <h2 id="how-title" className="display max-w-[14ch] text-5xl text-ink sm:text-7xl lg:text-8xl">{t("home.loop.title")}</h2>
      <div className="mt-12 grid gap-x-16 lg:mt-20 lg:grid-cols-2">
        <div className="hidden lg:block">
          <div className="sticky top-28 flex h-[calc(100vh-10rem)] max-h-[40rem] items-center justify-center rounded-3xl bg-sunken p-12">
            <DotFigure glyph={GLYPH_ORDER[active]} size={37} className="h-full w-full" />
          </div>
        </div>
        <ol>
          {GLYPH_ORDER.map((glyph, index) => (
            <li
              key={glyph}
              data-index={index}
              ref={(node) => { items.current[index] = node; }}
              className="flex flex-col justify-center border-t border-line py-10 lg:min-h-[60vh] lg:py-0 lg:first:border-t-0"
            >
              <div className="mb-8 rounded-2xl bg-sunken p-8 lg:hidden">
                <DotFigure glyph={glyph} size={31} className="mx-auto aspect-square w-full max-w-[15rem]" />
              </div>
              <span className="font-mono text-sm text-signal-text rtl:font-arabic">{formatNumber(index + 1)}</span>
              <h3 className="display mt-3 text-3xl text-ink sm:text-5xl">{t(`home.loop.${glyph}.title`)}</h3>
              <p className="mt-4 max-w-[46ch] text-base leading-7 text-muted sm:text-lg sm:leading-8">{t(`home.loop.${glyph}.body`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Loop;
