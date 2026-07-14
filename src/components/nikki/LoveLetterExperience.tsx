import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import confetti from "canvas-confetti";
import { FaHeart, FaHeartBroken, FaRegEnvelope } from "react-icons/fa";
import { NightSky, CursorSparkles } from "./Atmosphere";
import { MusicButton, useSongPlayer } from "./music";
type Scene =
  | "loading"
  | "welcome"
  | "yesterday"
  | "why"
  | "little"
  | "letter"
  | "askPopup"
  | "question"
  | "no"
  | "warning"
  | "lastChance"
  | "celebration"
  | "heart"
  | "ending";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

export default function LoveLetterExperience() {
  const [scene, setScene] = useState<Scene>("loading");
  const music = useSongPlayer("/Song.mp3");

  useEffect(() => {
    if (scene === "loading") {
      const t = setTimeout(() => setScene("welcome"), 2400);
      return () => clearTimeout(t);
    }
    if (scene === "heart") {
      const t = setTimeout(() => setScene("ending"), 3000);
      return () => clearTimeout(t);
    }
  }, [scene]);

  const go = (next: Scene) => setScene(next);

  return (
    <div className="relative min-h-screen w-full">
      <NightSky />
      <CursorSparkles />
      {scene !== "loading" && (
        <MusicButton playing={music.playing} ready={music.ready} onToggle={music.toggle} />
      )}

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {scene === "loading" && <Loading key="loading" />}
          {scene === "welcome" && <Welcome key="welcome" onOpen={() => go("yesterday")} />}
          {scene === "yesterday" && <Yesterday key="yesterday" onNext={() => go("why")} />}
          {scene === "why" && <WhyILikeYou key="why" onNext={() => go("little")} />}
          {scene === "little" && <LittleThings key="little" onNext={() => go("letter")} />}
          {scene === "letter" && <Letter key="letter" onNext={() => go("askPopup")} />}
          {scene === "askPopup" && <AskPopup key="askPopup" onNext={() => go("question")} />}
          {scene === "question" && (
            <TheQuestion
              key="question"
              onYes={() => go("warning")}
              onNo={() => go("no")}
            />
          )}
          {scene === "no" && <NoScreen key="no" />}
          {scene === "warning" && (
            <WarningPopup
              key="warning"
              onContinue={() => go("lastChance")}
              onBack={() => go("question")}
            />
          )}
          {scene === "lastChance" && (
            <LastChance
              key="lastChance"
              onYes={() => go("celebration")}
              onRun={() => go("question")}
            />
          )}
          {scene === "celebration" && <Celebration key="celebration" onDone={() => go("heart")} />}
          {scene === "heart" && <BigHeart key="heart" />}
          {scene === "ending" && <Ending key="ending" />}
        </AnimatePresence>
      </main>
    </div>
  );
}

/* ------------------------- Scenes ------------------------- */

function SceneWrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      {...fadeUp}
      className={`flex min-h-screen w-full items-center justify-center px-6 py-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function Loading() {
  return (
    <SceneWrap>
      <div className="text-center">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-8 h-16 w-16"
        >
          <FaHeart className="h-full w-full text-primary text-glow" />
        </motion.div>
        <p className="font-display text-2xl italic text-foreground/90 md:text-3xl text-glow">
          I made something just for you...
        </p>
      </div>
    </SceneWrap>
  );
}

function Welcome({ onOpen }: { onOpen: () => void }) {
  const [showType, setShowType] = useState(false);
  const [showBtn, setShowBtn] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setShowType(true), 1200);
    const b = setTimeout(() => setShowBtn(true), 16000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  return (
    <SceneWrap>
      <div className="max-w-2xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="font-script text-6xl text-glow md:text-8xl"
        >
          Hi My Princess👑 Nikki <span className="text-primary">❤</span>
        </motion.h1>

        {showType && (
          <div className="mt-10 min-h-[7rem] font-display text-xl italic text-foreground/85 md:text-2xl">
            <Typewriter
              options={{ delay: 55, deleteSpeed: 20, cursor: "|" }}
              onInit={(tw) => {
                tw.typeString("I made something for you.")
                  .pauseFor(1200).deleteAll()
                  .typeString("This is something i want to tell.")
                  .pauseFor(1200).deleteAll()
                  .typeString("It's something I wanted you to read.")
                  .pauseFor(1200).deleteAll()
                  .typeString("So...")
                  .pauseFor(800).deleteAll()
                  .typeString("Take your time.")
                  .pauseFor(900).deleteAll()
                  .typeString("Read everything slowly.")
                  .pauseFor(1000).deleteAll()
                  .typeString("Every word comes from my heart.")
                  .start();
              }}
            />
          </div>
        )}

        <AnimatePresence>
          {showBtn && (
            <motion.button
              key="open"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              onClick={onOpen}
              className="btn-heart mt-12 rounded-full px-9 py-4 font-sans text-base font-medium tracking-wide hover:[--tw-brightness:1.1] hover:btn-heart-hover"
            >
              ❤ Open My Heart ❤
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </SceneWrap>
  );
}

function LinesSequence({ lines, onDone, delay = 1400 }: { lines: string[]; onDone: () => void; delay?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= lines.length) return;
    const t = setTimeout(() => setI(i + 1), delay);
    return () => clearTimeout(t);
  }, [i, lines.length, delay]);
  return (
    <div className="flex flex-col items-center gap-6">
      {lines.slice(0, i + 1).map((line, idx) => (
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl italic text-foreground/90 md:text-4xl text-glow"
        >
          {line}
        </motion.p>
      ))}
      {i >= lines.length - 1 && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          onClick={onDone}
          className="btn-heart mt-10 rounded-full px-8 py-3 text-sm font-medium hover:btn-heart-hover"
        >
          Continue ❤
        </motion.button>
      )}
    </div>
  );
}

function Yesterday({ onNext }: { onNext: () => void }) {
  return (
    <SceneWrap>
      <div className="max-w-3xl text-center">
        <LinesSequence
          onDone={onNext}
          lines={[
            "So...",
            "You asked me something.",
            "\u201CDo you like me?\u201D",
            "I answered...",
            "Yes.",
            "But honestly...",
            "That one word...",
            "...was very small yaar to describe you.",
          ]}
        />
      </div>
    </SceneWrap>
  );
}

const REASONS = [
  "Your Beautifull Smile😊",
  "Your Caring and Loving Nature",
  "Your Kindness",
  "Jo sukoon milta hai mughe apse baat karke cant explain through words❤️",
  "The Way You Understand Me or kabhi bore nhi hote har reply dete😍",
  "The Excitement jab bhi apse baat karta jab bhi apke bare mein sochta that feeling is different😘",
  "The Comfort jo apke sath milta everything i can share with u😘",
  "The Way You Make Every day Special😘",
];

function WhyILikeYou({ onNext }: { onNext: () => void }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <SceneWrap>
      <div className="mx-auto w-full max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center font-script text-5xl text-glow md:text-6xl"
        >
          Why I like you
        </motion.h2>
        <p className="mt-4 text-center font-display italic text-foreground/70">
          Just a few reasons... out of so many.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, idx) => (
            <motion.button
              key={r}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, scale: 1.03 }}
              onClick={() => setOpenIdx(idx)}
              className="glass group relative flex min-h-[160px] flex-col items-center justify-center gap-3 rounded-2xl p-6 text-center transition-shadow hover:shadow-[0_0_40px_oklch(0.72_0.22_350/40%)]"
            >
              <FaHeart className="text-2xl text-primary transition-transform group-hover:scale-125 text-glow" />
              <span className="font-display text-lg text-foreground/90">{r}</span>
              <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
                style={{ boxShadow: "inset 0 0 40px oklch(0.72 0.22 350 / 30%)" }} />
            </motion.button>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button onClick={onNext} className="btn-heart rounded-full px-8 py-3 text-sm font-medium hover:btn-heart-hover">
            Continue ❤
          </button>
        </div>

        <AnimatePresence>
          {openIdx !== null && (
            <motion.div
              className="fixed inset-0 z-40 flex items-center justify-center bg-background/70 p-6 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenIdx(null)}
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-strong max-w-lg rounded-3xl p-10 text-center"
              >
                <FaHeart className="mx-auto mb-4 text-4xl text-primary text-glow animate-heartbeat" />
                <p className="font-display text-2xl italic text-foreground/95">{REASONS[openIdx]}</p>
                <p className="mt-3 font-sans text-sm text-foreground/70">...one of my favorite things about you.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SceneWrap>
  );
}

const MEMORIES = [
  "I wait for your messages 🥹.",
  "I smile while reading your texts pics everything😍.",
  "I remember random conversations ❤️.",
  "You slowly became my favorite notification ❤️.",
  "I don't know exactly when...",
  "bas tumse batte karte karte mughe bhut achaa laga and somehow i started likking u so much😘",
  "You became one of the most important people in my life yaar❤️.",
];

function LittleThings({ onNext }: { onNext: () => void }) {
  return (
    <SceneWrap>
      <div className="mx-auto w-full max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-script text-5xl text-glow md:text-6xl"
        >
          The little things
        </motion.h2>

        <div className="relative mt-16 pl-6 md:pl-10">
          <div className="absolute bottom-0 left-2 top-0 w-px bg-gradient-to-b from-transparent via-primary/60 to-transparent md:left-4" />
          {MEMORIES.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-10"
            >
              <span
                className="absolute -left-[14px] top-3 h-3 w-3 rounded-full bg-primary md:-left-[10px]"
                style={{ boxShadow: "0 0 12px oklch(0.72 0.22 350 / 90%)" }}
              />
              <div className="glass rounded-2xl px-6 py-5">
                <p className="font-display text-lg italic text-foreground/90 md:text-xl">{m}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button onClick={onNext} className="btn-heart rounded-full px-8 py-3 text-sm font-medium hover:btn-heart-hover">
            Continue ❤
          </button>
        </div>
      </div>
    </SceneWrap>
  );
}

function Letter({ onNext }: { onNext: () => void }) {
  const [open, setOpen] = useState(false);

  const paragraphs = [
    "Dear Nikki, ❤️🌸",
    <span><i>There's something about you that I can't quite put into ordinary words...</i> ✨</span>,
    <span>So bas main tumhe yeh batana chahta hoon ki <b>main tumhe bahut like karta hoon aur bahut pasand karta hoon.</b> ❤️🥹</span>,
    <span>Kyuki maine aapse itni baatein ki hain ki ab mujhe aapke saath hi bahut achha lagta hai yaar. 💖 Mujhe bahut pasand hai aapse baat karna, baatein share karna, aapke saath hasna 😂, aapko apne baare mein batana... bas <b>everything about you, Cutie.</b> 🥹❤️✨</span>,
    <span>Lekin kabhi main yeh sab direct bol hi nahi paaya. 🥺 Bas reels ya chhote-chhote messages ke through batata rehta tha. 💌 Maybe aap samajh jaate honge... ya shayad nahi. 🙈 Bas main dar jaata tha yaar.</span>,
    <span>Kyuki sach bataun... maine aaj tak, itne saalon mein, kabhi bhi kisi ko itna close nahi maana. ❤️🩹 Kabhi kisi ko itna pasand nahi kiya. Kabhi kisi ke baare mein itna nahi socha. Na hi kabhi kisi ko itna jaanne ki koshish ki. Lekin jab se aapse mila aur hamara itna strong bond bana... tab se na... mujhe aap bahut pasand aane lage. 🫶❤️</span>,
    <span>Aapke liye har chhoti se chhoti cheez karne ka mann karta hai. 🌸 Kyuki usse mujhe bhi khushi milti hai aur shayad aapko bhi. 😊 Lekin main kabhi bhi yeh sab direct nahi bol paaya, kyuki mujhe samajh hi nahi aata tha ki main yeh sab kaise bataun. 🥹</span>,
    <span><b>Because I never felt for someone like this before...</b> ❤️</span>,
    <span>And honestly... <b>I never wanted to lose you yaar.</b> 🥺💖</span>,
    <span><b>Because I like you so much.</b> ❤️✨</span>,
    <span>Aur haan... maybe aapko bhi mujhse baat karna pasand hoga. 🥹 Tabhi aap itni baatein karte ho, har chhoti-badi cheez share karte ho aur itne sweet-sweet replies dete ho. 💬💖 Aur sach bolun... aapke har reply ko padhkar main aur bhi close ho gaya aapse. ❤️</span>,
    <span>So maybe... <b>aap bhi mujhe pasand karte honge.</b> 🥹❤️</span>,
    <span>Aur agar aisa hai... toh <b>thank you yaar.</b> 🌹 Mere jaise insaan ko pasand karne ke liye. ❤️</span>,
    <span>Bas mujhe ek hi regret rehta hai... 🥺</span>,
    <span><b>Kaash main wahan hota... aapke paas.</b> 🤍</span>,
    <span>Toh aur zyada baatein karta, aur zyada masti karta 😄, aur aapke saath aur bhi achhe moments enjoy karta. 🌸✨ Lekin koi baat nahi... <b>main ek din zaroor aaunga.</b> ❤️🤞</span>,
    <span>So bas main aapko yeh batana chahta tha ki</span>,
    <span className="block text-center font-bold text-2xl my-2 text-[#c0174f]">❤️ Yes I Like You So Much From My Heart. ❤️🥹</span>,
    <span>Chahe aap kaise bhi ho yaar. ❤️ Aap apne baare mein kitna bhi bura bolo, kitna bhi gussa karo 😤,kitna bhi bolo mai achi nhi hun buri ho mughe nhi farak parega, ya kuch bhi ho... phir bhi mujhe <b>aap hi</b> bahut achhe lagte ho. 🫶💖</span>,
    <span>Main hamesha bas aapko aise hi hasta hua dekhna chahta hoon, <b>Cutie.</b> 😊🌸❤️</span>,
    <span> Ab apki sari confusion hat chuki hogi na shayad hope hat gyi hogi or jyada overthink bhi mat karna ab. 🥺🤍</span>,
    <span><b>I am real too.</b> ❤️</span>,
    <span>Aur finally...</span>,
    <span><b>Thank You Yaar...</b> 🥹🌹</span>,
    <span>Mere jaise boring ladke ko pasand karne ke liye. ❤️</span>,
    <span>Kyuki aaj tak na kisi ne mujhe itna pasand kiya, na itni value di, na itna loving nature ke saath care aur understanding di. Sirf aap hi ho ek jiske sath mughe bhut achaa feel hota hai sab kuch share karna sirf apke sath hi yaar. 🫂❤️</span>,
    <span>Yeh sab mujhe <b>aapse mila.</b> 🌸🥹</span>,
    <span>Aur uske liye...</span>,
    <span className="block text-center font-extrabold text-3xl my-4 text-[#c0174f]">Thank You So Much, Cutie. ❤️🌹✨</span>,
    <span><b>I Really Like You... More Than You Can Imagine.</b> ❤️🫶</span>
  ];

  return (
    <SceneWrap>
      <div className="mx-auto w-full max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-script text-5xl text-glow md:text-6xl"
        >
          A letter for you
        </motion.h2>

        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mt-16 flex flex-col items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setOpen(true)}
              className="group relative"
              aria-label="Open the letter"
            >
              <div className="glass-strong flex h-52 w-80 items-center justify-center rounded-2xl transition-shadow group-hover:shadow-[0_0_50px_oklch(0.72_0.22_350/50%)]">
                <FaRegEnvelope className="text-6xl text-primary text-glow" />
              </div>
              <p className="mt-6 text-center font-display italic text-foreground/80">Click to open</p>
            </motion.button>
          </motion.div>
        )}

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 rounded-3xl p-8 md:p-14"
              style={{
                background: "#ffffff",
                color: "#111111",
                border: "3px solid oklch(0.72 0.22 350 / 70%)",
                boxShadow:
                  "0 0 0 6px oklch(0.72 0.22 350 / 20%), 0 40px 100px rgba(0,0,0,0.6), 0 0 60px oklch(0.72 0.22 350 / 30%)",
                backgroundImage:
                  "repeating-linear-gradient(transparent, transparent 31px, oklch(0.75 0.05 250 / 25%) 31px, oklch(0.75 0.05 250 / 25%) 32px)",
              }}
            >
              <div className="space-y-7" style={{ fontFamily: "var(--font-hand)" }}>
                {paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.15 }}
                    style={{
                      fontSize: "1.25rem",
                      lineHeight: "2rem",
                      fontWeight: i === 0 || i === paragraphs.length - 1 ? 700 : 500,
                      color:
                        i === 0 || i === paragraphs.length - 1
                          ? "#c0174f"
                          : "#111111",
                    }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <div className="mt-12 flex justify-center">
                <button
                  onClick={onNext}
                  className="btn-heart rounded-full px-8 py-3 text-sm font-medium hover:btn-heart-hover"
                >
                  Continue ❤
                </button>🫣
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SceneWrap>
  );
}

function GlassPopup({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose?: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center bg-background/60 p-6 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong w-full max-w-lg rounded-3xl p-10 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function AskPopup({ onNext }: { onNext: () => void }) {
  return (
    <SceneWrap>
      <GlassPopup>
        <p className="font-display text-3xl italic text-foreground/95 text-glow">
          Can I ask you something?
        </p>
        <button
          onClick={onNext}
          className="btn-heart mt-8 rounded-full px-8 py-3 text-sm font-medium hover:btn-heart-hover"
        >
          Continue ❤
        </button>
      </GlassPopup>
    </SceneWrap>
  );
}

function TheQuestion({ onYes, onNo }: { onYes: () => void; onNo: () => void }) {
  return (
    <SceneWrap>
      <div className="mx-auto max-w-2xl text-center">
        <div className="space-y-6">
          {[
            "You told me .",
            "...that you feel the same  .",
            "But...",
            "I still wanted to ask like siriously u like me too .",
          ].map((l, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.7, duration: 0.9 }}
              className="font-display text-xl italic text-foreground/85 md:text-2xl"
            >
              {l}
            </motion.p>
          ))}
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 1 }}
          className="mt-12 font-script text-4xl leading-tight text-glow md:text-6xl"
        >
          
        </motion.h3>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.6, duration: 0.8 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-5"
        >
          <button onClick={onYes} className="btn-heart rounded-full px-10 py-4 text-base font-medium hover:btn-heart-hover">
            <FaHeart className="mr-2 inline" /> Yes
          </button>
          <button
            onClick={onNo}
            className="glass rounded-full px-10 py-4 text-base font-medium text-foreground/80 transition hover:text-foreground"
          >
            <FaHeartBroken className="mr-2 inline" /> No
          </button>
        </motion.div>
      </div>
    </SceneWrap>
  );
}

function NoScreen() {
  return (
    <SceneWrap>
      <div className="max-w-xl text-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="mx-auto mb-8 text-6xl"
        >
          🙂
        </motion.div>
        <LinesSequence
          onDone={() => { }}
          lines={[
            "It's okay ❤",
            "Thank you for reading everything.",
            "Having you in my life already means a lot.",
            "If you dont like me like asa ho bhi nhi sakta like u talk me everday every single hour but ager fir bhi so koi na main fir bhi apko pasand karta rahunga yaaar 😍.",
          ]}
        />
      </div>
    </SceneWrap>
  );
}

function WarningPopup({ onContinue, onBack }: { onContinue: () => void; onBack: () => void }) {
  const items = [
    "I'm not perfect.😍",
    "I am not smart like i am average.🥹  ",
    "I can be childish.🥲",
    "I'll annoy you sometimes 😞.",
    "mai bore bhi karta hun kabhi kabhi 🥲.",
    "kabhi kabhi apkko pareshaan kardiya kabhi kuch jyada hi 🥲.",
    "mai jyada attractive bhi nhi hun 🥲.",
    "But...",
    "I promise one thing.",
    "I'll never never  hurt you. Always make you smile😍",
  ];
  return (
    <SceneWrap>
      <GlassPopup>
        <p className="font-display text-2xl italic text-foreground/95">⚠ Before You Continue</p>
        <ul className="mt-6 space-y-2 text-left">
          {items.map((t, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
              className="font-sans text-sm text-foreground/85 md:text-base"
            >
              • {t}
            </motion.li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={onContinue} className="btn-heart rounded-full px-7 py-3 text-sm font-medium hover:btn-heart-hover">
            Continue ❤
          </button>
          <button onClick={onBack} className="glass rounded-full px-7 py-3 text-sm font-medium text-foreground/80 hover:text-foreground">
            Go Back 😅
          </button>
        </div>
      </GlassPopup>
    </SceneWrap>
  );
}

function LastChance({ onYes, onRun }: { onYes: () => void; onRun: () => void }) {
  const [runX, setRunX] = useState(0);
  const [runY, setRunY] = useState(0);
  const tries = useRef(0);
  return (
    <SceneWrap>
      <GlassPopup>
        <p className="font-display text-3xl italic text-foreground/95 text-glow">Still choosing me?</p>
        <p className="mt-4 font-display italic text-foreground/75">dekh lo sach mein Sweetie😂❤</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button onClick={onYes} className="btn-heart rounded-full px-8 py-3 text-sm font-medium hover:btn-heart-hover">
            ❤ Absolutely Yes
          </button>
          <motion.button
            animate={{ x: runX, y: runY }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseEnter={() => {
              tries.current += 1;
              if (tries.current > 4) return onRun();
              setRunX((Math.random() - 0.5) * 260);
              setRunY((Math.random() - 0.5) * 120);
            }}
            onClick={onRun}
            className="glass rounded-full px-8 py-3 text-sm font-medium text-foreground/80 hover:text-foreground"
          >
            🏃 Run Away
          </motion.button>
        </div>
      </GlassPopup>
    </SceneWrap>
  );
}

function Celebration({ onDone }: { onDone: () => void }) {
  const [line, setLine] = useState(0);
  const lines = [
    "Thank You...",
    "For Choosing Me.",
    "I'll Always Protect Your Smile.",
    "I'll never hurt you",
    "or bas khus raho aap 🥹❤  jald hi milne ayunga main apse  bas bula lo mughe ️.",
  ];

  useEffect(() => {
    // confetti bursts
    const end = Date.now() + 5000;
    const iv = setInterval(() => {
      confetti({
        particleCount: 40,
        spread: 70,
        startVelocity: 45,
        origin: { x: Math.random(), y: Math.random() * 0.3 },
        colors: ["#ff4d8d", "#ff8fc8", "#c58bff", "#ffd6ec", "#ffffff"],
      });
      if (Date.now() > end) clearInterval(iv);
    }, 350);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (line >= lines.length) {
      const t = setTimeout(onDone, 2200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setLine(line + 1), 1900);
    return () => clearTimeout(t);
  }, [line, onDone, lines.length]);

  // Falling hearts + petals — memoized so Math.random() doesn't re-run on every render
  const petalItems = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 8 + Math.random() * 8,
        delay: Math.random() * 6,
        isHeart: Math.random() > 0.5,
        color: Math.random() > 0.5 ? "oklch(0.75 0.20 15)" : "oklch(0.80 0.15 320)",
      })),
    []
  );

  return (
    <SceneWrap>
      <div className="pointer-events-none fixed inset-0 z-20">
        {petalItems.map((item) => (
          <span
            key={`h-${item.id}`}
            className="animate-petal absolute text-2xl"
            style={{
              left: `${item.left}%`,
              top: "-5vh",
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
              color: item.color,
              filter: "drop-shadow(0 0 8px currentColor)",
            }}
          >
            {item.isHeart ? "❤" : "✿"}
          </span>
        ))}
      </div>

      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="max-w-3xl text-center"
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl italic text-foreground text-glow md:text-5xl"
          >
            {lines[Math.min(line, lines.length - 1)]}
          </motion.p>
        </AnimatePresence>
      </motion.div>
    </SceneWrap>
  );
}

function BigHeart() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-30 flex items-center justify-center bg-black"
    >
      <div className="text-center">
        <FaHeart className="mx-auto text-[10rem] text-primary animate-heartbeat md:text-[14rem]" />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-10 font-script text-5xl text-glow md:text-7xl"
        >
          ❤ lots of Love my Baby ❤️😘 ❤
        </motion.p>
      </div>
    </motion.section>
  );
}

function Ending() {
  return (
    <SceneWrap>
      <div className="max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="font-script text-5xl text-glow md:text-7xl"
        >
          ✨ If you are happy then i am happy to my cutie  ❤️😘 ✨
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 font-display text-lg italic text-foreground/85 md:text-xl"
        >
          Lets gooooooo ❤️😘
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-4 font-sans text-sm text-foreground/60"
        >
          Thank you for making today unforgettable. ❤
        </motion.p>
      </div>
    </SceneWrap>
  );
}
