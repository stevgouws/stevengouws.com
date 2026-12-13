import React, { useRef, useState } from "react";
import useSound from "use-sound";
import { HasClassName } from "../types";
import styles from "./Carousel.module.css";

interface CarouselProps extends HasClassName {
  children: React.ReactElement[];
}

export default function Carousel({ children, className = "" }: CarouselProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playSwipe] = useSound("/sounds/swipe.mp3");
  const [playSwipeBack] = useSound("/sounds/swipe-back.mp3");
  const [playSwipeFast] = useSound("/sounds/shrp.mp3");

  function scrollToSlide(index: number) {
    if (!containerRef.current) return;
    const numberOfSlidesToScroll = Math.abs(index - currentSlideIndex);

    if (numberOfSlidesToScroll > 0) playSwipe();
    else playSwipeBack();
    if (numberOfSlidesToScroll > 2) playSwipeFast();

    containerRef.current.children[index].scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
    setCurrentSlideIndex(index);
  }

  function goToNext() {
    scrollToSlide(currentSlideIndex + 1);
  }

  function goToPrevious() {
    scrollToSlide(currentSlideIndex - 1);
  }

  return (
    <div
      className={`carousel-outer flex flex-col gap-6 max-w-full ${className}`}
    >
      <div className="flex items-center md:gap-8">
        <NavButton
          direction="left"
          onClick={goToPrevious}
          hide={currentSlideIndex === 0}
        />
        <div className={styles.inner} ref={containerRef}>
          {children}
        </div>
        <NavButton
          direction="right"
          onClick={goToNext}
          hide={currentSlideIndex === children.length - 1}
        />
      </div>
      <ProgressIndicator
        count={children.length}
        currentSlideIndex={currentSlideIndex}
        scrollToSlide={scrollToSlide}
      />
    </div>
  );
}

type NavButtonProps = {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  hide: boolean;
  direction: "left" | "right";
};

function NavButton({ onClick, hide, direction }: NavButtonProps) {
  return (
    <button
      className={`${styles.navButton} ${
        direction === "left" ? styles.navButtonLeft : styles.navButtonRight
      } flex items-center hover:opacity-75 justify-center ${
        hide ? "invisible" : ""
      }`}
      aria-hidden
      // hide nav buttons from screen readers as they can scroll the carousel without it and
      // then we don't have to track which slide is currently active
      // basically as far as the screen reader is concerned, the carousel is just a list of quotes
      // all shown at once
      onClick={onClick}
    >
      <img src={`/arrow-${direction}.webp`} />
    </button>
  );
}

type ProgressIndicatorProps = {
  count: number;
  currentSlideIndex: number;
  scrollToSlide: (index: number) => void;
};

function ProgressIndicator({
  count,
  currentSlideIndex,
  scrollToSlide,
}: ProgressIndicatorProps) {
  return (
    <div>
      <div className="progress-indicator flex justify-center items-end h-4">
        {new Array(count).fill(undefined).map((_, index) => (
          <div
            key={index}
            className={`${styles.bar} mx-1 bg-blue-dark ${
              index === currentSlideIndex ? styles.active : ""
            }`}
            onClick={() => scrollToSlide(index)}
          ></div>
        ))}
      </div>
    </div>
  );
}
