import React from "react";
import Button from "../components/Button";
import Quotes from "../containers/quotes";
import { numberOfYearsExperience } from "../utils";
import { HasClassName } from "../types";
import styles from "./index.module.css";

export default function Home() {
  const quotesSectionRef = React.useRef<HTMLDivElement>(null);
  return (
    <div>
      <main className="min-h-full flex flex-col">
        <section className="max-w-3xl pt-12 pb-16 md:pt-16 md:pb-24 xl:py-48 px-8 md:px-24 box-border relative">
          <div className="flex items-baseline flex-col print:flex-row">
            <ProfilePic className="mb-12" />
            <h1 className="text-5xl mb-0 leading-none font-sansAlt font-bold">
              Steven Gouws
            </h1>
            <h2 className="text-3xl font-normal">Full-stack developer</h2>
            <p className="text-lg">
              I’m a Full-stack developer with{" "}
              <b>{numberOfYearsExperience} years experience</b> building web
              apps commercially.
            </p>
            <p className="text-lg">
              I <b>love</b> what I do and care deeply about how what I build
              translates into <b>user experience</b>.
            </p>
            <div className="mt-12 flex gap-2 md:gap-4 flex-col md:flex-row">
              <div className="shrink-0">
                <Button
                  className="full-width"
                  onClick={() => {
                    window.location.href = "/cv";
                  }}
                >
                  Check out my CV
                </Button>
              </div>
              <ScrollDown
                onClick={() => {
                  if (!quotesSectionRef.current) return;
                  quotesSectionRef.current.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              />
            </div>
          </div>
        </section>
        <section
          className="bg-teal-highlightLight py-24 flex flex-col items-center justify-center"
          ref={quotesSectionRef}
        >
          <Quotes />
        </section>
      </main>

    </div>
  );
}

type ProfilePicProps = HasClassName;

function ProfilePic({ className = "" }: ProfilePicProps) {
  return (
    <div className={className}>
      <div className={`${styles.profilePic} bg-teal-highlight pt-4`}>
        <img
          src={"/steven-profile-pic.webp"}
          alt={"Head-shot photo of Steven Gouws"}
        />
      </div>
    </div>
  );
}

type ScrollDownProps = {
  onClick: React.MouseEventHandler<HTMLImageElement>;
};

function ScrollDown({ onClick }: ScrollDownProps) {
  return (
    <div className={styles.scrollDown}>
      <div className={styles.scrollDownText} aria-hidden>
        <div>or kind words from colleagues</div>
      </div>
      <img
        src="/hand-drawn-arrow.webp"
        onClick={onClick}
        role="button"
        tabIndex={0}
        aria-label="or kind words from colleagues"
      />
    </div>
  );
}
