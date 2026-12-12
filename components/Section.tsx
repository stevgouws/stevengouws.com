import { HasClassName } from "../types";
import styles from "./Section.module.css";

interface SectionProps extends HasClassName {
  children: React.ReactNode;
  avoidPrintPageBreak?: boolean;
  showHrOnPrint?: boolean;
}

export default function Section({
  children,
  className,
  avoidPrintPageBreak,
  showHrOnPrint = false,
}: SectionProps) {
  return (
    <section
      className={`${styles.section} ${avoidPrintPageBreak ? "break-inside-avoid" : ""} ${className ?? ""}`}
    >
      {children}
      <hr className={`my-4 ${!showHrOnPrint ? "print:hidden" : ""}`} />
    </section>
  );
}
