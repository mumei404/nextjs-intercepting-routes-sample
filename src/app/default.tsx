// implicit な children スロットがハードナビ時に active state を復元できない場合の
// セーフティネット。通常ルートは実ページにマッチするためここは保険。
export default function Default() {
  return null;
}
