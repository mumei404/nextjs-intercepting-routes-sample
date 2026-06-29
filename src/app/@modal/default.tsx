// modal スロットがどのルートにもマッチしないとき（/post 表示中など）に描画される
// フォールバック。何も出したくないので null を返す。
// これが無いと、未マッチ時に 404 になる。
export default function Default() {
  return null;
}
