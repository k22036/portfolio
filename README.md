# My Portfolio

[k22036.github.io/portfolio](https://k22036.github.io/portfolio/)

Astroの静的サイトです。プロジェクトはMarkdownで管理し、Tailwind CSSで表示を整えています。

## ローカル開発

Node.jsのバージョンは `.node-version`、Bunのバージョンは `package.json` の `packageManager` を参照します。

```sh
bun ci --ignore-scripts
bun run dev
```

ブラウザーで [http://localhost:4321/portfolio/](http://localhost:4321/portfolio/) を開きます。

```sh
bun run fix
bun run check
bun --bun playwright install chromium webkit
bun run test:e2e
bun audit
```

`fix` はBiomeで整形、import整理、安全に自動修正できるlintの修正を行います。`check` はBiomeの警告もエラー扱いにし、Astroの型検査まで実行します。Tailwindのクラス順も検査するので、指摘があれば差分を確認して並べ替えます。

`test:e2e` は本番用HTMLをビルドし、BunでPlaywrightを起動します。デスクトップはChromium、モバイルはWebKitのiPhone 17エミュレーションで、直接アクセスと再読み込み、ページ間の移動、プロジェクトの詳細の開閉、画像、アクセシビリティを検査します。

## プロジェクトを追加する

`src/content/projects/<カテゴリ>/<プロジェクト名>.md` にMarkdownを追加します。既存のMarkdownファイルをひな形にできます。

- `title` にプロジェクト名、`category` にカテゴリ、`order` にカテゴリ内の表示順を設定します。
- `summary` を設定すると、詳細を開く前の一覧に短い概要を表示します。
- トップページの「ピックアップ」に掲載するには `featured` に表示順を指定します。
- トップページの「研究」に掲載するには `research: true` を設定します。
- 公開リポジトリがある場合は `repository` にHTTPSのURLを設定します。省略すると「非公開」と表示します。
- スクリーンショットは `src/images/` に置き、`screenshots` にMarkdownファイルからの相対パスと代替テキストを設定します。

## セキュリティと依存更新

PR・`main` へのpush・毎週の定期実行で、`bun audit` による開発依存を含む監査、ZizmorによるActions監査、GitleaksによるGit履歴のシークレット検査を行います。Pagesの書き込み権限は公開ジョブに限定しています。

Actionsの参照を変更したときは [gh-actions-lock](https://github.com/github/gh-actions-lock) で `.github/workflows/actions.lock` を再生成します。Gitleaksのコンテナはイメージのdigestで固定しています。

```sh
gh actions-lock
gh actions-lock --verify --fail-on-warning
```

[Renovate GitHub App](https://github.com/apps/renovate) をこのリポジトリに有効化すると、依存ライブラリ、Bun、Node.js、Actionsの更新PRが作成されます。更新PRで `bun.lock` と `actions.lock` の差分も確認します。

`package.json` の `css-what` の上書きは、Astroが使うSVGOの推移的依存の修正です。SVGO側が修正版に移行した時点で上書きを外し、`bun audit` を再実行します。
