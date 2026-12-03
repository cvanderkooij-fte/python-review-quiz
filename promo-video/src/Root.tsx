import { Composition, Folder } from "remotion";
import { BanksScene } from "./BanksScene";
import { CtaScene } from "./CtaScene";
import { IntroScene } from "./IntroScene";
import { ProgressScene } from "./ProgressScene";
import { PromoVideo } from "./PromoVideo";
import { QuizScene } from "./QuizScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Promo-Scenes">
        <Composition id="Intro" component={IntroScene} width={1920} height={1080} fps={30} durationInFrames={105} />
        <Composition id="Quiz" component={QuizScene} width={1920} height={1080} fps={30} durationInFrames={225} />
        <Composition id="Progress" component={ProgressScene} width={1920} height={1080} fps={30} durationInFrames={165} />
        <Composition id="Banks" component={BanksScene} width={1920} height={1080} fps={30} durationInFrames={165} />
        <Composition id="CallToAction" component={CtaScene} width={1920} height={1080} fps={30} durationInFrames={150} />
      </Folder>
      <Composition
        id="CertificateTrainerPromo"
        component={PromoVideo}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={750}
      />
    </>
  );
};
