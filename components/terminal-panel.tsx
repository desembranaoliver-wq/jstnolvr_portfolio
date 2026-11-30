
"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent,
} from "react";

import {
  Maximize2,
  Minimize2,
  X,
  Terminal as TerminalIcon,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import {
  getPortfolioAnswer,
  guideQuestionGroups,
  isGuideHelpRequest,
  isGuideQuestion,
} from "@/lib/portfolio-qa";

type OutputLine = {
  prompt?: string;
  text: string;
  tone?: "normal" | "muted" | "error" | "accent";
};

const PROMPT = "JSTN C:\\Users\\JSTN\\Portfolio";
const DEFAULT_TERMINAL_HEIGHT = 230;

const initialHistory: OutputLine[] = [
  { text: "JSTN PORTFOLIO TERMINAL", tone: "muted" },
  {
    text: "Choose a guide question below, or type the question exactly as shown.",
    tone: "normal",
  },
  {
    text: 'Type "help" to show the guide questions again.',
    tone: "muted",
  },
];

export function TerminalPanel() {
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState<OutputLine[]>(initialHistory);
  const [showGuides, setShowGuides] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [terminalHeight, setTerminalHeight] = useState(
    DEFAULT_TERMINAL_HEIGHT
  );
  const [isMaximized, setIsMaximized] = useState(false);

  const previousHeightRef = useRef(DEFAULT_TERMINAL_HEIGHT);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const submitQuestion = (rawQuestion: string) => {
    const typed = rawQuestion.trim();

    if (!typed) return;

    if (isGuideHelpRequest(typed)) {
      const helpLines: OutputLine[] = [
        {
          prompt: PROMPT,
          text: typed,
          tone: "accent",
        },
        {
          text: "Available guide questions are listed below.",
          tone: "muted",
        },
      ];

      setHistory((current) =>
        [...current, ...helpLines].slice(-100)
      );

      setShowGuides(true);
      setQuestion("");
    } else {
      const supported = isGuideQuestion(typed);
      const answer = getPortfolioAnswer(typed);

      const questionLine: OutputLine = {
        prompt: PROMPT,
        text: typed,
        tone: "accent",
      };

      const answerLines: OutputLine[] = answer.map(
        (text, index) => {
          let tone: OutputLine["tone"];

          if (supported && index === 0) {
            tone = "normal";
          } else if (supported) {
            tone = "muted";
          } else if (index === 0) {
            tone = "error";
          } else {
            tone = "muted";
          }

          return {
            text,
            tone,
          };
        }
      );

      setHistory((current) =>
        [
          ...current,
          questionLine,
          ...answerLines,
        ].slice(-100)
      );

      setShowGuides(!supported);
      setQuestion("");
    }

    requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop =
          outputRef.current.scrollHeight;
      }

      inputRef.current?.focus();
    });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitQuestion(question);
  };

  const beginResize = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    event.preventDefault();

    const startY = event.clientY;
    const startHeight = terminalHeight;

    setIsMaximized(false);

    const onMove = (moveEvent: PointerEvent) => {
      const nextHeight =
        startHeight + startY - moveEvent.clientY;

      setTerminalHeight(
        Math.max(
          144,
          Math.min(
            Math.round(window.innerHeight * 0.7),
            nextHeight
          )
        )
      );
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);

      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    document.body.style.cursor = "ns-resize";
    document.body.style.userSelect = "none";

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
  };

  const resizeByKeyboard = (
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    if (
      event.key !== "ArrowUp" &&
      event.key !== "ArrowDown"
    ) {
      return;
    }

    event.preventDefault();
    setIsMaximized(false);

    const step = event.key === "ArrowUp" ? 20 : -20;

    setTerminalHeight((height) =>
      Math.max(
        144,
        Math.min(
          Math.round(window.innerHeight * 0.7),
          height + step
        )
      )
    );
  };

  const toggleMaximized = () => {
    if (isMaximized) {
      setTerminalHeight(previousHeightRef.current);
      setIsMaximized(false);
      return;
    }

    previousHeightRef.current = terminalHeight;

    setTerminalHeight(
      Math.max(
        260,
        Math.min(
          Math.round(window.innerHeight * 0.58),
          560
        )
      )
    );

    setIsMaximized(true);
  };

  if (!isOpen) {
    return (
      <div className="terminal-reopen-bar">
        <button
          type="button"
          className="terminal-reopen-button"
          onClick={() => setIsOpen(true)}
        >
          <TerminalIcon aria-hidden className="size-3" />
          <span>TERMINAL</span>
          <ChevronUp aria-hidden className="size-3" />
        </button>
      </div>
    );
  }

  return (
    <section
      className="terminal-panel"
      aria-label="Portfolio question terminal"
      style={{
        height: `${terminalHeight}px`,
        flexBasis: `${terminalHeight}px`,
      }}
    >
      <div
        className="terminal-panel__resizer"
        role="separator"
        aria-label="Resize terminal panel"
        aria-orientation="horizontal"
        aria-valuemin={144}
        aria-valuemax={1000}
        aria-valuenow={terminalHeight}
        tabIndex={0}
        onPointerDown={beginResize}
        onKeyDown={resizeByKeyboard}
      />

      <div className="terminal-panel__header">
        <div className="terminal-panel__tabs">
          <span className="terminal-panel__tab terminal-panel__tab--active">
            <TerminalIcon aria-hidden className="size-3" />
            TERMINAL
          </span>
        </div>

        <div className="terminal-panel__controls">
          <span className="terminal-panel__profile">
            PORTFOLIO SESSION
          </span>

          <button
            type="button"
            className="terminal-panel__control-button"
            aria-label={
              isMaximized
                ? "Restore terminal height"
                : "Expand terminal"
            }
            title={isMaximized ? "Restore panel" : "Expand panel"}
            onClick={toggleMaximized}
          >
            {isMaximized ? (
              <Minimize2 aria-hidden className="size-3" />
            ) : (
              <Maximize2 aria-hidden className="size-3" />
            )}
          </button>

          <button
            type="button"
            className="terminal-panel__control-button"
            aria-label="Close terminal"
            title="Close terminal"
            onClick={() => setIsOpen(false)}
          >
            <X aria-hidden className="size-3" />
          </button>
        </div>
      </div>

      <div className="terminal-panel__body">
        <div
          className="terminal-output"
          ref={outputRef}
          onClick={() => inputRef.current?.focus()}
        >
          <div className="terminal-banner">
            JSTN / PORTFOLIO GUIDE
          </div>

          {history.map((line, index) => (
            <div
              className={`terminal-line terminal-line--${line.tone ?? "normal"}`}
              key={`${index}-${line.text}`}
            >
              {line.prompt ? (
                <>
                  <span className="terminal-prompt">
                    {line.prompt}&gt;
                  </span>{" "}
                  <span>{line.text}</span>
                </>
              ) : (
                <span>{line.text}</span>
              )}
            </div>
          ))}

          {showGuides && (
            <div
              className="terminal-guides"
              aria-label="Guide questions"
            >
              {guideQuestionGroups.map((group) => (
                <div
                  className="terminal-guide-group"
                  key={group.title}
                >
                  <div className="terminal-guide-group__title">
                    {group.title}
                  </div>

                  <div className="terminal-guide-group__questions">
                    {group.questions.map((guideQuestion) => (
                      <button
                        className="terminal-guide-question"
                        key={guideQuestion}
                        type="button"
                        onClick={() =>
                          submitQuestion(guideQuestion)
                        }
                      >
                        <span aria-hidden="true">›</span>{" "}
                        {guideQuestion}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <form
            className="terminal-input-line"
            onSubmit={submit}
          >
            <label
              className="terminal-prompt"
              htmlFor="terminal-question"
            >
              {PROMPT}&gt;
            </label>

            <input
              ref={inputRef}
              id="terminal-question"
              value={question}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setQuestion(event.target.value)
              }
              autoComplete="off"
              autoCapitalize="sentences"
              spellCheck={false}
              aria-label="Enter one of the portfolio guide questions"
              placeholder="Type a guide question or help..."
            />

            <span
              className="terminal-caret"
              aria-hidden="true"
            />
          </form>
        </div>

        <div
          className="terminal-scroll-indicator"
          aria-hidden="true"
        >
          <ChevronDown className="size-3" />
        </div>
      </div>
    </section>
  );
}
