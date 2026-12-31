import styles from "./Cover.module.css";

// the pale squares behind the front and back covers; a fixed pattern, so server and client agree
const CELLS = Array.from({ length: 70 }, (_, i) => ({ i, col: i % 10, row: Math.floor(i / 10) })).filter(
  ({ col, row }) => (col + row) % 2 === 0,
);

/** `cover` animates with the cover timeline; otherwise the page's scroll reveal fades them in. */
export default function Squares({ cover }: { cover?: boolean }) {
  return (
    <div className={styles.squares} aria-hidden="true" dir="ltr">
      {CELLS.map(({ i, col, row }) => (
        <span
          key={i}
          style={{ gridColumn: col + 1, gridRow: row + 1 }}
          {...(cover ? { "data-cover": "square" } : { "data-reveal": "fade", "data-step": (i * 7) % 11 })}
        />
      ))}
    </div>
  );
}
