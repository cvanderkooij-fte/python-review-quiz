import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { BanksScene } from "./BanksScene";
import { CtaScene } from "./CtaScene";
import { IntroScene } from "./IntroScene";
import { ProgressScene } from "./ProgressScene";
import { QuizScene } from "./QuizScene";

// 105 + 225 + 165 + 165 + 150 - 4 * 15 = 750 frames (25 s at 30 fps).
export const PromoVideo: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Intro" durationInFrames={105}>
      <IntroScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 15 })} />
    <TransitionSeries.Sequence name="Quiz" durationInFrames={225}>
      <QuizScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 15 })} />
    <TransitionSeries.Sequence name="Progress" durationInFrames={165}>
      <ProgressScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 15 })} />
    <TransitionSeries.Sequence name="Banks" durationInFrames={165}>
      <BanksScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
    <TransitionSeries.Sequence name="Call to action" durationInFrames={150}>
      <CtaScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
