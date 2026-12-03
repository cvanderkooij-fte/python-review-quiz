import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "./fonts";

const BankCard: React.FC<{ index: number; title: string; meta: string; own?: boolean }> = ({
  index,
  title,
  meta,
  own,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = (0.6 + index * 0.35) * fps;
  const appear = interpolate(frame, [start, start + 0.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        flex: 1,
        height: 380,
        borderRadius: 24,
        padding: 44,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: own ? "transparent" : "#f6f6f3",
        border: own ? "5px dashed #FF9E1B" : "5px solid #f6f6f3",
        opacity: appear,
        translate: `0px ${(1 - appear) * 60}px`,
      }}
    >
      <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.1, color: own ? "#FF9E1B" : "#0b0b0b" }}>
        {title}
      </div>
      <div style={{ fontSize: own ? 36 : 44, fontWeight: own ? 400 : 700, lineHeight: 1.3, color: own ? "#FFFFFF" : "#52514e" }}>{meta}</div>
    </div>
  );
};

export const BanksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nl = interpolate(frame, [3.4 * fps, 3.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.2, 1),
  });

  return (
    <AbsoluteFill
      name="Banks"
      style={{
        backgroundColor: "#2D2926",
        fontFamily,
        paddingLeft: 140,
        paddingRight: 140,
        paddingTop: 110,
      }}
    >
      <Interactive.Div
        name="Kicker"
        style={{
          color: "#FF9E1B",
          fontSize: 40,
          fontWeight: 800,
          letterSpacing: 2,
          textTransform: "uppercase",
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Vragenbanken
      </Interactive.Div>
      <Interactive.Div
        name="Headline"
        style={{
          color: "#FFFFFF",
          fontSize: 104,
          fontWeight: 900,
          lineHeight: 1.05,
          marginTop: 16,
          opacity: interpolate(frame, [0.2 * fps, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0.2 * fps, 0.8 * fps], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Kies je certificaat
      </Interactive.Div>

      <div style={{ display: "flex", gap: 40, marginTop: 60 }}>
        <BankCard index={0} title="PRINCE2 7 Foundation" meta="210 vragen" />
        <BankCard index={1} title="Python Review" meta="364 vragen" />
        <BankCard index={2} title="+ Jouw certificaat" meta="Maak zelf vragen met de Claude-skill oefenvragen maken" own />
      </div>

      <Interactive.Div
        name="Language row"
        style={{
          marginTop: 64,
          display: "flex",
          alignItems: "center",
          gap: 36,
          opacity: interpolate(frame, [2.6 * fps, 3.1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            width: 260,
            height: 80,
            borderRadius: 40,
            backgroundColor: "#4a4542",
            fontSize: 36,
            fontWeight: 800,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 6,
              width: 124,
              height: 68,
              borderRadius: 34,
              backgroundColor: "#FF9E1B",
              translate: `${nl * 124}px 0px`,
            }}
          />
          <span style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: nl > 0.5 ? "#D9D9D6" : "#2D2926" }}>
            EN
          </span>
          <span style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: nl > 0.5 ? "#2D2926" : "#D9D9D6" }}>
            NL
          </span>
        </div>
        <span style={{ color: "#FFFFFF", fontSize: 52, fontWeight: 600 }}>Het scherm in het Nederlands of Engels</span>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
