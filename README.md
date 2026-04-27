# Nobile Voice Salon LP

ボイストレーニングサロン「Nobile Voice Salon」のランディングページ。

## 構成

- `index.html` — マークアップ
- `styles.css` — レイアウトとビジュアル
- `script.js` — FAQアコーディオン / スクロール連動アニメーション / ヒーロー画像のパララックス

## 機能

- セクションごとのフェード＋スライドアップ演出（IntersectionObserver）
- ヒーロー画像の軽量パララックス
- FAQアコーディオン（`+` → `×` 風の回転トグル）
- `prefers-reduced-motion` 対応
- PC固定幅レイアウト（最大幅 1100px）

## 表示方法

1. リポジトリをクローン / ダウンロード
2. `index.html` をブラウザで開く

ローカルサーバで動かす場合:

```sh
python3 -m http.server 8000
# http://localhost:8000 を開く
```
