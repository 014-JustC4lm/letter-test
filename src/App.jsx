import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Components
import Slide from "./components/Slide";
import TypingText from "./components/TypingText";
import LoadingScreen from "./components/LoadingScreen";
import ConfettiEffect from "./components/ConfettiEffect";

// Assets
import cat from "./assets/img/cat.mp4";
import hbd1 from "./assets/img/hbd1.mp4";
import hbd3 from "./assets/img/hbd3.jpg";
import cat2 from "./assets/img/cat2.mp4";
import cat3 from "./assets/img/cat3.jpg";
import letter from "./assets/img/letter.jpg";
import toro from "./assets/img/toro.mp4";

export default function App() {
  const [step, setStep] = useState(0);
  const [loadingDone, setLoadingDone] = useState(false);
  
  // confetti muncul sekali ketika enter slide pertama
  const [confettiTriggered, setConfettiTriggered] = useState(false);

  const slides = [
    {
      video: hbd1,
      header: "SELAMAT ULANG TAHUNN🎂",
      text: "There's more waiting, click the button below to keep going!",
      buttonText: "Tap heree",
    },
    {
      image: hbd3,
      header: "ini tesxt yahahah",
      text: "Selamat naik level kehidupan rawrrr",
      buttonText: "Next😋",
    },
    {
      image: cat3,
      header: "Sweet sixteen for the coolest person I know!",
      text: "i have a gift for ya on the last slide, so keep going!",
      buttonText: "Lanjut laa🆙",
    },
    {
      video: cat2,
      header: "You really get even amazing with each year that passes, and that's wonderful",
      text: "ini isi ceritanya, yang keren keren ajah",
      buttonText: "continuee⏩",
    },
    {
      video: cat,
      header: "text an lagi lorem ismup",
      text: "HIDUP JOKOEI",
      buttonText: "HIDUPOPP",
    },
    {
      image: letter,
      text: "this is the last one, u can click the button to claim your gift. read it slowly and carefully yaaa",
      buttonText: "yes yesss! i wanna claim my gift!!",
    },
  ];

  const finalMessage = 'lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet soluta autem porro. Iure quia dolor tenetur eius aut nisi, ex rem repellendus ipsum! Officiis ipsa reiciendis nihil delectus maiores quo, dolorum placeat numquam. Quibusdam culpa dolores voluptatem ducimus, enim rem aperiam! Libero, culpa distinctio esse ut amet nulla dolorem officiis modi sint repellat, consectetur sed exercitationem asperiores voluptatibus, voluptatum cumque minus minima unde. Facilis mollitia, dicta, fuga quo itaque quas sequi dolorem ducimus recusandae animi accusamus, vel nemo corrupti aliquid excepturi molestiae aliquam nobis autem dolor illum soluta maxime totam cumque. Nesciunt, minus? Illum ipsam, nostrum numquam quaerat ullam, voluptas magnam minima nulla eligendi necessitatibus quis, magni quisquam expedita ab exercitationem culpa illo aspernatur reprehenderit optio rem quia doloribus ex? Nemo et quae consectetur omnis hic adipisci neque, assumenda recusandae impedit mollitia magni at odio asperiores delectus, sed nobis! Eius in expedita quas, adipisci odit impedit ad officiis quos assumenda minima modi, vero beatae facere, et molestiae. Magnam veniam minus, architecto animi velit in impedit. Inventore, doloribus ipsa reprehenderit maiores dignissimos aliquid sunt esse laudantium ex iste hic in distinctio aliquam, odit eos sapiente nam necessitatibus assumenda obcaecati blanditiis? Veritatis deleniti quo odit culpa illo sunt cum, repellat commodi! Deleniti eius dolor nobis eligendi, distinctio ut quibusdam iure est quia deserunt quae nisi quisquam veritatis sed hic quis doloremque? Quas nam rerum ab assumenda eos, itaque similique repellat voluptatum quisquam, asperiores atque eius, est doloremque harum animi? Saepe omnis sint eveniet eum magnam! Optio praesentium labore eveniet eaque reiciendis voluptatibus provident sit nemo accusantium ad nesciunt amet omnis, at alias. Facilis dolores quaerat temporibus hic itaque! Accusamus ab, velit ad beatae amet architecto totam aperiam. Quo fugiat, minima odio qui rerum dolorum voluptatem ipsa nam atque soluta adipisci eum quae itaque quaerat provident ut impedit! Nisi cupiditate totam quam quibusdam, excepturi impedit sunt dolor quasi nihil quae minus perspiciatis ab autem omnis accusamus minima. Rerum minus, voluptatibus odio, magnam, aperiam quam voluptatem sed temporibus provident repudiandae expedita libero eligendi iste delectus omnis? Rerum nobis esse temporibus nulla quasi reiciendis debitis ipsam iusto totam quod odio repellat facere ad, ipsa odit vero aliquid nihil eligendi possimus itaque omnis accusamus voluptatibus, hic autem! Necessitatibus eius distinctio illo corporis voluptates laudantium, est, harum rem modi voluptatem similique facere. Debitis nam, alias quisquam consequuntur id esse molestias perspiciatis natus ullam suscipit illo tenetur cumque corporis quasi. Molestias, perspiciatis aspernatur odio numquam enim magni perferendis.';
  
  const isLast = step === slides.length;

  // Trigger confetti first time slide screen appears
  if (loadingDone && !confettiTriggered) {
    setTimeout(() => setConfettiTriggered(true), 300);
  }

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative bg-animated z-0">

      {/* Confetti only once */}
      {confettiTriggered && <ConfettiEffect active={true} />}

      {/* Background animations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="blob"></div>
        <div className="blob"></div>
        <div className="blob"></div>
      </div>

      <AnimatePresence mode="wait">
        {!loadingDone ? (
          // Fade loading out
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="w-full"
          >
            <LoadingScreen onFinish={() => setLoadingDone(true)} />
          </motion.div>
        ) : (
          // Fade slide in
          <motion.div
            key="slides"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full"
          >
            {!isLast ? (
              <Slide key={step} {...slides[step]} onNext={() => setStep(step + 1)} />
            ) : (
              <Slide key="final" video={toro} header="For You 🐥🐣" isLast>
                <TypingText text={finalMessage} speed={30} />
              </Slide>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
