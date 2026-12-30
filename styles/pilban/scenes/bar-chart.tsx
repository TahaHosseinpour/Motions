import React from "react";
import { ease, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { SceneDef, T } from "../theme";

type BarItem = {
  label: string;
  value: number;
  display: string;
  sub?: string;
  color?: string;
  at?: number;
};

/**
 * bar-chart — Clean pure-white background horizontal comparison bar chart
 * (shot 19: GTA game budgets growing to $2 Billion).
 *
 * props:
 *  - bars: BarItem[]   list of bars [{ label, value, display, sub?, color?, at? }]
 *  - rtl?: boolean     if true, bars grow right-to-left (default true for Persian)
 */
export const barChart: SceneDef = {
  captionHandling: "auto",
  captionMode: "dark-on-light",
  defaultCaptionY: 250,
  Component: ({ f, p }) => {
    const bars = (p.bars as BarItem[]) ?? [
      { label: "نسل اول", value: 10, display: "۱۰ میلیون" },
      { label: "نسل دوم", value: 100, display: "۱۰۰ میلیون" },
      { label: "نسل سوم", value: 200, display: "۲۰۰ میلیون" },
      { label: "امروز", value: 2000, display: "۲ میلیارد", sub: "تخمینی" },
    ];
    const maxVal = Math.max(...bars.map((b) => b.value), 1);

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: T.white,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "360px 76px 240px",
          boxSizing: "border-box",
          gap: 54,
          direction: "rtl",
        }}
      >
        {bars.map((bar, i) => {
          const startF = Math.round((bar.at ?? i * 0.25) * FPS);
          const prog = tween(f, startF, startF + 18, 0, 1, ease.out);
          const pct = Math.max(4, (bar.value / maxVal) * 100) * prog;
          const isBiggest = bar.value === maxVal;
          const barColor = bar.color ?? (isBiggest ? T.accent : T.accentAlt);

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                opacity: Math.min(1, prog * 2.5),
              }}
            >
              {/* Label */}
              <div
                style={{
                  width: 240,
                  flexShrink: 0,
                  textAlign: "left",
                  fontFamily: T.font,
                  fontSize: 44 * T.fontSizeScale,
                  color: T.ink,
                  lineHeight: 1.25,
                }}
              >
                {bar.label}
              </div>

              {/* Track + growing bar */}
              <div
                style={{
                  flex: 1,
                  borderRight: `4px solid ${T.ink}`,
                  paddingRight: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  minHeight: 92,
                }}
              >
                <div
                  style={{
                    height: isBiggest ? 92 : 76,
                    width: `${Math.min(72, pct * 0.72)}%`,
                    minWidth: prog > 0.05 ? 16 : 0,
                    background: barColor,
                    borderRadius: "12px 0 0 12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    padding: "0 18px",
                    boxSizing: "border-box",
                  }}
                >
                  {isBiggest && prog > 0.6 && (
                    <div
                      style={{
                        fontFamily: T.font,
                        fontSize: 44 * T.fontSizeScale,
                        fontWeight: T.fontWeight,
                        color: "#FFFFFF",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {bar.display}
                    </div>
                  )}
                </div>

                {!isBiggest && (
                  <div
                    style={{
                      fontFamily: T.font,
                      fontSize: 42 * T.fontSizeScale,
                      fontWeight: T.fontWeight,
                      color: T.ink,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {bar.display}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  },
};
