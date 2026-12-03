import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "./fonts";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Intro"
      style={{
        backgroundColor: "#2D2926",
        fontFamily,
        justifyContent: "center",
        paddingLeft: 160,
        paddingRight: 160,
      }}
    >
      <Img
        name="Logo"
        src={staticFile("fte-groep-color.png")}
        style={{
          position: "absolute",
          right: 140,
          bottom: 100,
          width: 260,
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <Interactive.Div
        name="Kicker"
        style={{
          color: "#FF9E1B",
          fontSize: 56,
          fontWeight: 800,
          letterSpacing: 2,
          textTransform: "uppercase",
          opacity: interpolate(frame, [0.2 * fps, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0.2 * fps, 0.8 * fps], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Certificaat in zicht?
      </Interactive.Div>
      <Interactive.Div
        name="Headline"
        style={{
          color: "#FFFFFF",
          fontSize: 140,
          fontWeight: 900,
          lineHeight: 1.05,
          marginTop: 24,
          opacity: interpolate(frame, [0.6 * fps, 1.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0.6 * fps, 1.3 * fps], ["0px 50px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Oefen slimmer met de
        <br />
        <span style={{ color: "#FF9E1B" }}>Certificate Trainer</span>
      </Interactive.Div>
      <Interactive.Div
        name="Underline"
        style={{
          height: 14,
          marginTop: 48,
          backgroundColor: "#FF9E1B",
          borderRadius: 7,
          width: interpolate(frame, [1.3 * fps, 2.2 * fps], [0, 420], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
    </AbsoluteFill>
  );
};
