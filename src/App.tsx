import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { styles, type LearningStyle } from "./types/quiz";
import { questions } from "./data/questions";
import { read, save, trackPixelEvent } from "./utils/tracking";
import { score } from "./utils/scoring";
import { LandingPage } from "./components/LandingPage";
import { QuizFlow, LeadForm } from "./components/QuizFlow";
import { ResultPage } from "./components/ResultPage";
import { TrackingDebugger } from "./components/TrackingDebugger";
type State = { answers: LearningStyle[]; step: number; name: string };
const empty: State = { answers: [], step: 0, name: "" };
const total = questions.length;
function restore(): State {
  const s = read("quiz") as State | null;
  return s &&
    Array.isArray(s.answers) &&
    s.answers.length <= total &&
    s.answers.every((a) => styles.includes(a)) &&
    Number.isInteger(s.step) &&
    s.step >= 0 &&
    s.step <= s.answers.length &&
    typeof s.name === "string" &&
    (!s.name || (s.name.trim().length >= 2 && s.step === total))
    ? s
    : empty;
}
function route(state: State) {
  if (location.pathname === "/hasil" && state.name) return "/hasil";
  if (location.pathname === "/kuis") return state.name ? "/hasil" : "/kuis";
  return "/";
}
export default function App() {
  const [state, setState] = useState(restore);
  const [page, setPage] = useState(() => route(state));
  const [saved, setSaved] = useState(true);
  const { answers, step, name } = state;
  const home = page === "/";
  const viewedLanding = useRef(false);
  const pendingResult = useRef(false);
  function update(next: State) {
    setState(next);
    setSaved(
      save("quiz", { answers: next.answers, step: next.step, name: next.name }),
    );
  }
  function go(path: string) {
    history.pushState(null, "", path);
    setPage(path);
  }
  function start() {
    if (name || !answers.length)
      trackPixelEvent("ViewContent", { content_name: "Kuis Gaya Belajar" });
    if (name) update(empty);
    go("/kuis");
  }
  useEffect(() => {
    function pop() {
      setPage(route(state));
    }
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, [state]);
  useEffect(() => {
    if (location.pathname !== page)
      history.replaceState(null, "", page + location.search);
    if (home && !viewedLanding.current) {
      viewedLanding.current = true;
      trackPixelEvent("PageView");
    }
    if (page === "/hasil" && pendingResult.current) {
      pendingResult.current = false;
      trackPixelEvent("CompleteRegistration", {
        content_name: score(answers).primary,
      });
    }
    document.title =
      { "/": "Kuis Gaya Belajar", "/kuis": "Kuis", "/hasil": "Hasil Kuis" }[
        page
      ] + " | BelajarPas";
  }, [page, home, answers]);
  useEffect(() => {
    if (home && location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [step, page]);
  const brand = (
    <a
      href="/"
      className="brand"
      onClick={(e) => {
        e.preventDefault();
        go("/");
        window.scrollTo(0, 0);
      }}
    >
      <img width="39" height="39" src="/logo.svg" alt="" />
      <span>
        Belajar<span className="text-brand">Pas</span>
      </span>
    </a>
  );
  const resume = !name && answers.length > 0;
  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <div className="wrap row">
          {brand}
          {home ? (
            <>
              <nav className="hidden md:flex gap-9">
                <a href="#masalah">Masalah</a>
                <a href="#manfaat">Manfaat</a>
                <a href="#cara">Cara Kerja</a>
                <a href="#faq">FAQ</a>
              </nav>
              <button className="btn small" onClick={start}>
                {resume ? "Lanjutkan" : "Mulai Kuis"}
                <ArrowRight size={18} />
              </button>
            </>
          ) : (
            <button className="plain" onClick={() => go("/")}>
              Beranda <X size={18} />
            </button>
          )}
        </div>
      </header>
      <main tabIndex={-1} className={home ? "" : "flow flex-1"}>
        {!saved && (
          <p role="alert">
            Penyimpanan browser tidak tersedia. Progres akan hilang saat halaman
            dimuat ulang.
          </p>
        )}
        {home ? (
          <LandingPage start={start} resume={resume} />
        ) : page === "/hasil" ? (
          <ResultPage name={name} answers={answers} restart={start} />
        ) : step === total ? (
          <LeadForm
            back={() => update({ ...state, step: step - 1 })}
            submit={(name) => {
              if (pendingResult.current) return;
              pendingResult.current = true;
              update({ ...state, name });
              trackPixelEvent("Lead");
              go("/hasil");
            }}
          />
        ) : (
          <QuizFlow
            key={step}
            step={step}
            selected={answers[step]}
            back={() => (step ? update({ ...state, step: step - 1 }) : go("/"))}
            answer={(a) => {
              const next = answers.slice();
              next[step] = a;
              update({ answers: next, step: step + 1, name: "" });
            }}
          />
        )}
      </main>
      <footer>
        <div className="wrap row flex-wrap">
          {brand}
          <p>Demo kuis gaya belajar. Data kuis hanya disimpan di browser.</p>
          <TrackingDebugger />
        </div>
      </footer>
    </div>
  );
}
