const AR = '[\\u0600-\\u06FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF]';
const RUN = new RegExp(`(${AR}(?:[${AR.slice(1, -1)}\\s]*${AR})?)`);

/** English text that may contain ﷺ or short Arabic — renders those runs in the Arabic face. */
export default function Text({ children }: { children: string }) {
  const parts = children.split(RUN);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <span key={i} className="ar-run" lang="ar">
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}
