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

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      name="Call to action"
      style={{
        backgroundColor: "#FF9E1B",
        fontFamily,
        justifyContent: "center",
        paddingBottom: 120,
        paddingLeft: 160,
        paddingRight: 160,
      }}
    >
      <Interactive.Div
        name="Headline"
        style={{
          color: "#2D2926",
          fontSize: 150,
          fontWeight: 900,
          lineHeight: 1.05,
          opacity: interpolate(frame, [0.1 * fps, 0.7 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0.1 * fps, 0.8 * fps], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
          transformOrigin: "left center",
        }}
      >
        Begin vandaag
        <br />
        met oefenen
      </Interactive.Div>
      <Interactive.Div
        name="Link"
        style={{
          alignSelf: "flex-start",
          marginTop: 56,
          padding: "24px 36px",
          borderRadius: 18,
          backgroundColor: "#2D2926",
          color: "#FFFFFF",
          fontSize: 46,
          fontWeight: 700,
          opacity: interpolate(frame, [0.8 * fps, 1.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.8 * fps, 1.3 * fps], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        cvanderkooij-fte.github.io/python-review-quiz/certificate-trainer
      </Interactive.Div>
      <Interactive.Div
        name="Note"
        style={{
          marginTop: 36,
          color: "#2D2926",
          fontSize: 48,
          fontWeight: 600,
          opacity: interpolate(frame, [1.4 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Gratis en zonder account. Met je FTE Claude-account kan het ook.
      </Interactive.Div>
      <Img
        name="Logo"
        src={staticFile("fte-groep-white.png")}
        style={{
          position: "absolute",
          right: 140,
          bottom: 100,
          width: 260,
          opacity: interpolate(frame, [1.6 * fps, 2.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
