import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "./fonts";

// Mastery bars like the trainer's Progress tab. The weakest topic gets an orange
// outline once the "smart mix" line appears.

const TopicBar: React.FC<{
  index: number;
  name: string;
  value: number;
  status: string;
  color: string;
  ink: string;
  highlight?: boolean;
}> = ({ index, name, value, status, color, ink, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = (0.6 + index * 0.2) * fps;
  const grow = interpolate(frame, [start, start + 1.1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const ring = highlight
    ? interpolate(frame, [3.0 * fps, 3.4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "430px 1fr 120px 420px",
        alignItems: "center",
        gap: 32,
        padding: "18px 28px",
        borderRadius: 16,
        outline: `5px solid rgba(255, 158, 27, ${ring})`,
        outlineOffset: 4,
        opacity: interpolate(frame, [start - 0.3 * fps, start], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <span style={{ fontSize: 40, fontWeight: 700, color: "#0b0b0b" }}>{name}</span>
      <div style={{ height: 22, borderRadius: 11, backgroundColor: "#e6e5df", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${value * grow}%`, backgroundColor: color, borderRadius: 11 }} />
      </div>
      <span style={{ fontSize: 38, fontWeight: 800, color: "#0b0b0b", textAlign: "right" }}>
        {value ? `${Math.round(value * grow)}%` : "–"}
      </span>
      <span style={{ fontSize: 32, fontWeight: 700, color: ink }}>{status}</span>
    </div>
  );
};

export const ProgressScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Progress"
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
        Voortgang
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
        Zie precies waar je staat
      </Interactive.Div>

      <Interactive.Div
        name="Mastery card"
        style={{
          marginTop: 48,
          backgroundColor: "#f6f6f3",
          borderRadius: 24,
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
          opacity: interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <TopicBar index={0} name="Business case" value={88} status="Sterk" color="#0ca30c" ink="#006300" />
        <TopicBar index={1} name="Risk" value={64} status="Gaat de goede kant op" color="#fab219" ink="#7a5200" />
        <TopicBar index={2} name="Quality" value={41} status="Meer oefenen" color="#d03b3b" ink="#a32525" highlight />
        <TopicBar index={3} name="Plans" value={0} status="Nog te weinig antwoorden" color="#b5b4ad" ink="#8a8983" />
      </Interactive.Div>

      <Interactive.Div
        name="Smart mix line"
        style={{
          marginTop: 44,
          color: "#FFFFFF",
          fontSize: 52,
          fontWeight: 600,
          opacity: interpolate(frame, [3.0 * fps, 3.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [3.0 * fps, 3.5 * fps], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        De <span style={{ color: "#FF9E1B", fontWeight: 800 }}>slimme mix</span> vraagt vaker naar je zwakke
        onderwerpen.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
