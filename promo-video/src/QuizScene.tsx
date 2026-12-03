import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "./fonts";

// A mock of the trainer's quiz card (Dutch interface, PRINCE2 bank question principles-07).
// The cursor clicks the correct option at 2.6 s; the card then shows the feedback.

const CLICK_SECONDS = 2.6;

const OptionRow: React.FC<{ n: number; text: string; correct: boolean; withCursor?: boolean }> = ({
  n,
  text,
  correct,
  withCursor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const answered = interpolate(frame, [CLICK_SECONDS * fps, (CLICK_SECONDS + 0.25) * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const appear = interpolate(frame, [(0.5 + n * 0.12) * fps, (0.9 + n * 0.12) * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: "relative",
        zIndex: withCursor ? 10 : 0,
        display: "flex",
        alignItems: "center",
        gap: 22,
        height: 74,
        padding: "0 24px",
        borderRadius: 12,
        border: `2px solid ${correct && answered > 0.5 ? "#0ca30c" : "#dddcd5"}`,
        backgroundColor: correct && answered > 0.5 ? "#e3f4e3" : "#fcfcfb",
        opacity: appear * (correct ? 1 : 1 - 0.45 * answered),
        translate: `0px ${(1 - appear) * 20}px`,
        fontSize: 32,
        color: "#0b0b0b",
      }}
    >
      <span
        style={{
          width: 42,
          height: 42,
          flex: "none",
          borderRadius: 8,
          border: "2px solid #dddcd5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          fontWeight: 800,
          color: "#52514e",
        }}
      >
        {n}
      </span>
      <span style={{ flex: 1 }}>{text}</span>
      {correct && answered > 0.5 ? (
        <span style={{ color: "#006300", fontWeight: 800, fontSize: 28 }}>✓ Goed</span>
      ) : null}
      {withCursor ? <Cursor /> : null}
    </div>
  );
};

const Cursor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <svg
      width="48"
      height="60"
      viewBox="0 0 24 30"
      style={{
        position: "absolute",
        right: 260,
        top: 34,
        translate: interpolate(frame, [1.4 * fps, 2.4 * fps], ["420px 420px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.45, 0, 0.2, 1),
        }),
        scale: interpolate(
          frame,
          [2.5 * fps, CLICK_SECONDS * fps, 2.8 * fps],
          [1, 0.8, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        opacity: interpolate(frame, [1.3 * fps, 1.5 * fps, 4 * fps, 4.4 * fps], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.35))",
      }}
    >
      <path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 17 L20 17 Z" fill="#0b0b0b" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
};

export const QuizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Quiz"
      style={{
        backgroundColor: "#2D2926",
        fontFamily,
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 140,
        paddingRight: 140,
        gap: 90,
      }}
    >
      <div style={{ width: 640, flex: "none" }}>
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
          Oefenen
        </Interactive.Div>
        <Interactive.Div
          name="Headline"
          style={{
            color: "#FFFFFF",
            fontSize: 104,
            fontWeight: 900,
            lineHeight: 1.05,
            marginTop: 20,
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
          Korte rondes, direct uitleg
        </Interactive.Div>
        <Interactive.Div
          name="Support"
          style={{
            color: "#D9D9D6",
            fontSize: 50,
            lineHeight: 1.3,
            marginTop: 36,
            opacity: interpolate(frame, [3.2 * fps, 3.8 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [3.2 * fps, 3.8 * fps], ["0px 30px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Bij elk antwoord zie je waarom het goed of fout is.
        </Interactive.Div>
      </div>

      <Interactive.Div
        name="Quiz card"
        style={{
          flex: 1,
          backgroundColor: "#f6f6f3",
          borderRadius: 24,
          padding: 48,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
          opacity: interpolate(frame, [0.1 * fps, 0.7 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.1 * fps, 0.9 * fps], ["80px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#52514e" }}>
          <span>Vraag 3 van 10 · The seven principles</span>
          <span>Score 2/2</span>
        </div>
        <div style={{ fontSize: 38, fontWeight: 600, lineHeight: 1.3, color: "#0b0b0b", margin: "10px 0 12px" }}>
          The project board authorizes only one stage at a time and decides at the end of each stage whether
          to commit to the next. Which principle is this?
        </div>
        <OptionRow n={1} text="Manage by exception" correct={false} />
        <OptionRow n={2} text="Manage by stages" correct withCursor />
        <OptionRow n={3} text="Focus on products" correct={false} />
        <OptionRow n={4} text="Ensure continued business justification" correct={false} />
        <Interactive.Div
          name="Feedback"
          style={{
            marginTop: 10,
            padding: "20px 26px",
            borderRadius: 12,
            backgroundColor: "#e3f4e3",
            borderLeft: "8px solid #0ca30c",
            fontSize: 30,
            lineHeight: 1.35,
            color: "#0b0b0b",
            opacity: interpolate(frame, [2.8 * fps, 3.2 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [2.8 * fps, 3.3 * fps], ["0px 20px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <b style={{ color: "#006300" }}>Goed!</b> Stages give the board control points where it decides whether
          to continue.
        </Interactive.Div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
