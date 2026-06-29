// intercept した画面を上から被せるための見た目だけのラッパ。
// CSS の .overlay（globals.css）で画面全体を覆う。
// intercept 版のページだけがこれを使い、標準ルートの実ページは使わない。
// → 同じ画面でも「intercept されたときだけオーバーレイになる」ことを表す。
export function Overlay({ children }: { children: React.ReactNode }) {
  return <div className="overlay">{children}</div>;
}
