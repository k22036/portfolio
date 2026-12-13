# リポジトリガイドライン

## プロジェクト構成

- このポートフォリオは Astro と Tailwind CSS で構築した静的サイトです。GitHub Pages の `/portfolio/` 配下に公開します。ページは `src/pages/`、共通レイアウトとコンポーネントは `src/layouts/` と `src/components/`、サイト全体のスタイルは `src/index.css` にあります。公開先のベースパスが必要な内部リンクには `import.meta.env.BASE_URL` を使います。
- プロジェクトは `src/content/projects/<category>/<project-slug>.md` に追加します。`src/categories.ts` にあるカテゴリを使い、`title`、`category`、`order` を設定します。本文とフロントマターは既存のファイルを参考にしてください。スクリーンショットは `src/images/` に置き、Markdown からの相対パスと、画像の内容が伝わる代替テキストを指定します。ファビコンなどの静的ファイルは `public/` に置きます。

## ビルドとローカル開発

- Node.js は `.node-version`、Bun は `package.json` で指定されたバージョンを使います。`bun ci --ignore-scripts` でロックファイルに従って依存関係をインストールします。
- `bun run dev` で開発サーバーを起動し、`http://localhost:4321/portfolio/` を開きます。`bun run build` で `dist/` に本番用ファイルを生成し、`bun run preview` でローカル確認できます。
- `bun run check` で Biome のチェックと Astro の型検査を実行します。`bun run fix` で整形、インポートの整理、安全に自動修正できる lint の修正を行います。

## コーディングスタイルと命名

インデントはスペース 2 個とし、TypeScript は strict モードを使います。Astro のコンポーネントとレイアウトのファイル名は `ProjectCard.astro` のように PascalCase にします。プロジェクトのスラッグとテストヘルパーのファイル名は kebab-case にします。Tailwind のクラス順は Biome のルールに従います。

## テスト

`bun --bun playwright install chromium webkit` でブラウザーを準備します。`bun run test:e2e` で本番用のビルドを作成し、デスクトップ Chromium とモバイル WebKit の両方でテストします。テストは `tests/` に `*.spec.ts` として置き、確認する挙動が伝わる名前を付けます。`tests/pages/` のページオブジェクトを再利用してください。変更に関わるページ遷移、プロジェクト詳細の操作、アクセシビリティを確認します。axe の検査では違反が 0 件であることを確認します。

## コミットとプルリクエスト

コミットの件名は、変更内容を短い動詞句で表します。直近の履歴では `feat:`、`fix:`、`docs:`、`test:` などの接頭辞が使われています。プルリクエストの対象は `main` とし、変更の概要と実行した確認項目を記載します。関連 Issue があればリンクし、見た目が変わる場合はスクリーンショットを添えます。CI では Biome、Astro、Playwright、セキュリティの各チェックを実行し、`main` から検証済みのビルドを公開します。
