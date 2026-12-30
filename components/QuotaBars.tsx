import type { Lang } from "@/lib/lang";

const TEXT = {
  en: [["Without 9FlowGo", "Stops at the limit"], ["With 9FlowGo", "Keeps going"]],
  id: [["Tanpa 9FlowGo", "Berhenti saat limit"], ["Dengan 9FlowGo", "Jalan terus"]],
};

/** Satu akun melawan tiga: tiap ruas adalah kuota satu akun, terisi sekali saat terlihat. */
export default function QuotaBars({ lang }: { lang: Lang }) {
  return (
    <dl className="bars">
      {TEXT[lang].map(([name, result], i) => (
        <div key={name} data-reveal="self">
          <dt>{name}</dt>
          <dd>{result}</dd>
          <dd className="bars__line" aria-hidden="true">
            {[0, 1, 2].map((n) => <i key={n} data-full={i === 1 || n === 0} style={{ "--n-th": n } as React.CSSProperties} />)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
