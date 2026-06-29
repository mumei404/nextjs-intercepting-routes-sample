// children スロットがハードナビ時に状態を復元できない場合のフォールバック。
// 通常のルートは実ページにマッチするので、ここは保険として null を返す。
export default function Default() {
  return null;
}
