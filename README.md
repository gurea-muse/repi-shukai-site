# レピちゃん集会サイト — 実装環境版

D案（works風・Discography Archive）の1ファイルHTMLを、Vite + React + TypeScript + Tailwind CSS の
コードプロジェクトに移したもの。元の文言・デザイン・画像はそのまま。

> **開発中のため、合言葉（パスワード）の門があります。** 公開するときは門を外すこと。
> この門は目隠しであって本物のセキュリティではない（合言葉は `src/config.ts` に平文で入っている）。

## 合言葉

- 初期値: **`sabernelo`**
- 変更場所: `src/config.ts` の `SITE_PASSWORD`（1か所だけ）
- 正解後は同じタブの `sessionStorage` に記録され、再訪時は再入力不要になる

## スタッフ専用ページ（フォトコン審査用）

- 場所: サイトの `/staff-repi/`（表側のページからはリンクしていない隠しページ、`noindex` 指定あり）
- 合言葉: **`sabernelo`**（現在は本体と同じ合言葉。変更場所は `src/config.ts` の `STAFF_PASSWORD`）
- 内容: レピちゃんフォトコンの審査の流れ・審査基準（3項目×1〜5点＋コメント）・リンク集
- 審査シート（Google Sheets）の URL は未確定で「準備中」表示。決まったら `src/config.ts` の
  `JUDGING_SHEET_URL` に入力するとリンク化される
- 審査データ自体は共有シートで管理し、このページは案内用の拠点という位置づけ

### 審査ページ（スタッフページ内「04 JUDGING」）

- 応募CSV（拡張機能のブックマーク出力）を取り込むと、カテゴリータブ付きの応募一覧を表示する
- 採点は 魅力・構図・独創性 の3項目（各1〜5点）と、各投稿へのコメント入力欄。採点とコメントはブラウザ内（localStorage）に保存される
- 「出力」ボタンで自分の採点結果CSV（審査員名／投稿URL／ユーザー名／@ID／カテゴリー／魅力／構図／独創性／コメント）をダウンロードできる
- 全員の結果CSVを取り込むと「総合結果」が有効になり、投稿ごとの合計点・平均点と並び替え（魅力・構図・独創性・合計）が確認できる
- 応募データ・採点データはリポジトリには含めない。すべてCSV取り込みとブラウザ内保存で扱う
- ※本体の門と同様、目隠しであり本物のセキュリティではない（公開リポジトリのため）

## 起動・ビルド

```bash
cd repi-site-impl
npm install        # 初回だけ
npm run dev        # 開発サーバー（http://localhost:5173）
npm run build      # 型チェック + 静的ビルド → dist/ ができる
npm run preview    # dist/ をローカルで開く（http://localhost:4173）
```

## 構成

```
repi-site-impl/
├── index.html            # 入口（Google Fonts: Archivo / IBM Plex Mono / Noto Sans JP）
├── vite.config.ts        # base: './'（どこに置いても相対パスで動く）
├── src/
│   ├── main.tsx          # App: 門 → サイトの切り替え
│   ├── config.ts         # ★合言葉・BOOTHリンク・集会ルール・VRChatグループ名
│   ├── content.ts        # 文言データ（ビジュアル・SCHEDULEのメモ・MEMORIES）
│   ├── index.css         # Tailwind + D案のデザイン（紙・墨・朱、影なし、角2px、罫線のみ）
│   ├── lib/dates.ts      # 毎月第2土曜日の自動計算（JST）
│   └── components/
│       ├── Gate.tsx      # 合言葉の門
│       └── Site.tsx      # サイト本体（ヒーロー〜フッター）
└── public/assets/
    ├── visual-island.webp   # 集会ワールド — 月夜の浮島
    ├── visual-stage.webp    # 集会ワールド — 円形ステージの広場
    └── repi-chibi.webp      # レピちゃんのちびイラスト
```

## デザイン方針（D案のまま）

- 紙 `#ECECE7`・墨 `#171713`・朱 `#A61E30` の1テーマのみ。紫グラデーション禁止。
- 影なし、角は 2px、区切りは罫線のみ。よくあるカードグリッドは使わない（トラックリスト形式）。
- アイコンは Lucide の線アイコン（`lucide-react`）。ヘッダーは真っ白で画像なし。
- 大きなヒーロータイトル「レピちゃん集会」＋スクロールで横に流れる動きを残している。
- コントラストは Leonardo で確認済みの値（本文 12.9:1、二次テキスト 6.4:1、朱 6.1:1）。

## 集会ルール（自動計算）

- 毎月第2土曜日 22:00〜23:00（JST）。当日の 23:00 を過ぎたら翌月の回が「次回」になる。
- 2026-12-08 時点の次回は **2026年12月12日（土）**、その次は **2027年1月9日（土）**（`date` コマンドで曜日を確認済み）。

## GitHub Pages に置く場合の手順（まだ実行していない）

1. GitHub で新しいリポジトリを作る（**このプロジェクトでは作っていない**）。
2. このフォルダの中身を push する（`node_modules/` と `dist/` は `.gitignore` 済み）。
3. どちらかで公開する:
   - **A. GitHub Actions でビルドして公開**: `npm run build` を Actions で実行し、`dist/` を Pages にデプロイする。
     リポジトリ名が `https://<ユーザー名>.github.io/<リポジトリ名>/` になる場合は、
     `vite.config.ts` の `base: './'` を `base: '/<リポジトリ名>/'` に変えてからビルドする。
   - **B. `dist/` の中身だけを置く**: `dist/` を別ブランチや別リポジトリに置けば、そのまま静的サイトとして動く。
     `base: './'` のおかげで、置き場所の深さによらず相対パスで読める。
4. 公開前に `src/config.ts` の門を外すか、合言葉を決め直すか決める（門は目隠しであり、本物の鍵ではない）。

## 残っている未定項目

- **VRChat グループの URL は未確認**。サイト上は「Group REPI.9762」という名前だけを識別子として出し、
  リンクは「IN PREPARATION（準備中）」のまま。URL が分かったら `src/config.ts` に追加し、
  `src/components/Site.tsx` の LINK セクションをリンク化する。
- X（#Repi3D）・Discord のリンクも同じく「準備中」のまま。
- BOOTH のリンクは元のまま: https://booth.pm/ja/items/9016663
- 公開先は未決定（GitHub Pages か、コード一式のみか）。リポジトリ作成・push・公開はしていない。
