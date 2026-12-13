import styles from "./QuoteCard.module.css";

interface QuoteCardProps {
  name: string;
  title: string;
  quote: string;
  profilePicFileName: string;
  profilePicAlt: string;
  linkedInUrl: string;
}

export function QuoteCard({
  name,
  title,
  quote,
  profilePicFileName,
  profilePicAlt,
  linkedInUrl,
}: QuoteCardProps) {
  return (
    <>
      <div className={styles.wrapper}>
        <div
          className={`${styles.card} bg-white px-8 py-6 rounded-md`}
          title={`View ${name}'s profile on LinkedIn`}
          onClick={() => {
            window.open(linkedInUrl, "_blank", "noopener");
          }}
        >
          <h4 className={`${styles.name} text-gray-800 leading-none m-0`}>{name}</h4>
          <h6 className={`${styles.title} text-gray-800 leading-tight m-0`}>{title}</h6>
          <img
            className={styles.pic}
            src={`/${profilePicFileName}`}
            alt={profilePicAlt}
          />
          <div className={`relative ${styles.quoteWrapper}`}>
            <div className={`italic ${styles.quote}`}>
              <p>{replaceAsterisksWithBoldTags(quote)}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function replaceAsterisksWithBoldTags(text: string): string[] {
  const emphasisRegex = /\*(.*?)\*/g;
  const matches = text.matchAll(emphasisRegex);
  const emphasisRanges = [...matches].map((match) => ({
    start: match.index ?? 0,
    end: (match.index ?? 0) + match[0].length,
    text: match[1],
  }));

  const textParts = [];
  let lastEnd = 0;
  emphasisRanges.forEach((range) => {
    textParts.push(text.slice(lastEnd, range.start));
    textParts.push(<b key={range.text}>{range.text}</b>);
    lastEnd = range.end;
  });
  textParts.push(text.slice(lastEnd));

  return textParts;
}
