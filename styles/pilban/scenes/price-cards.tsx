import React from "react";
import { ease, mix, tween } from "../../../core/anim";
import { FPS } from "../../../core/types";
import { PilbanImage } from "../kit";
import { SceneDef, T } from "../theme";

type PriceCardItem = {
  title: string;
  price: string;
  badge?: string;
  id?: string;
  color?: string;
  at?: number;
};

/**
 * price-cards — Pure-white background progressive e-commerce / cost breakdown cards
 * (shot 25: PS5 + Ultimate Edition + 200GB Internet appearing one by one).
 *
 * props:
 *  - cards: PriceCardItem[]  up to 3 cards (2 side-by-side on top, 1 wide card below)
 */
export const priceCards: SceneDef = {
  captionHandling: "auto",
  captionMode: "dark-on-light",
  defaultCaptionY: 250,
  Component: ({ f, p }) => {
    const cards = ((p.cards as PriceCardItem[]) ?? [
      { title: "کارت اول", price: "۱۸۰,۰۰۰,۰۰۰ تومان", badge: "پیشنهادی", at: 0 },
      { title: "کارت دوم", price: "۳۸,۵۰۰,۰۰۰ تومان", badge: "ویژه", at: 1.0 },
      { title: "کارت سوم (بسته تکمیلی)", price: "۱۲,۷۵۲,۰۰۰ تومان", at: 2.0 },
    ]).slice(0, 3);

    const renderCard = (card: PriceCardItem, idx: number, wide: boolean) => {
      const startF = Math.round((card.at ?? idx * 1.0) * FPS);
      const localF = f - startF;
      if (localF < 0) return null;
      const popP = tween(localF, 0, 10, 0, 1, ease.back);
      const accent = card.color ?? (idx === 0 ? T.good : idx === 1 ? T.accentAlt : T.accent);

      return (
        <div
          key={idx}
          style={{
            gridColumn: wide ? "1 / span 2" : undefined,
            background: "#FFFFFF",
            borderRadius: 28,
            border: "2px solid rgba(20,20,20,0.09)",
            boxShadow: "0 18px 42px rgba(0,0,0,0.08)",
            padding: 28,
            display: "flex",
            flexDirection: wide ? "row" : "column",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            transform: `scale(${mix(0.75, 1, popP)})`,
            opacity: Math.min(1, popP * 1.5),
            position: "relative",
            direction: "rtl",
          }}
        >
          {card.badge && (
            <div
              style={{
                position: "absolute",
                top: 18,
                left: 18,
                background: accent,
                color: "#FFFFFF",
                fontFamily: T.font,
                fontSize: 30 * T.fontSizeScale,
                fontWeight: T.fontWeight,
                padding: "6px 16px",
                borderRadius: 12,
              }}
            >
              {card.badge}
            </div>
          )}

          {card.id && (
            <div style={{ width: wide ? 200 : "100%", height: wide ? 180 : 280, flexShrink: 0 }}>
              <PilbanImage id={card.id} fit="contain" />
            </div>
          )}

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: wide ? "flex-start" : "center",
              textAlign: wide ? "right" : "center",
              gap: 16,
              width: "100%",
            }}
          >
            <div
              style={{
                fontFamily: T.font,
                fontSize: 42 * T.fontSizeScale,
                fontWeight: T.fontWeight,
                color: T.ink,
                lineHeight: 1.4,
              }}
            >
              {card.title}
            </div>
            <div
              style={{
                background: accent,
                color: "#FFFFFF",
                fontFamily: T.font,
                fontSize: 38 * T.fontSizeScale,
                fontWeight: T.fontWeight,
                padding: "12px 26px",
                borderRadius: 999,
                whiteSpace: "nowrap",
              }}
            >
              {card.price}
            </div>
          </div>
        </div>
      );
    };

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: T.white,
          padding: "430px 56px 180px",
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "auto auto",
          gap: 32,
          alignContent: "center",
        }}
      >
        {cards.map((c, i) => renderCard(c, i, i === 2))}
      </div>
    );
  },
};
