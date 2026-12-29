---

title: "GitHubのpublicなリポジトリを確認できるアプリケーション"
category: personal-dev
order: 3
summary: "GitHub のユーザー名を指定して、公開リポジトリの検索や README の閲覧ができるアプリ。"
repository: "https://github.com/k22036/show-repos"
screenshots:

- image: "../../../images/show-repos.png"
  alt: "GitHubユーザー名の入力欄、検索・絞り込み、公開リポジトリ一覧が表示された画面"

---

#### 使用技術

- Next.js、TypeScript、Tailwind CSS
- Octokit、nuqs

最初に私の公開リポジトリが表示されます。画面上で GitHub のユーザー名を入力すると、そのユーザーの一覧に切り替えられます。リポジトリ名や説明文で検索し、主要言語やフォークの有無で絞り込めます。表示順は更新日の新しい順と名前順から選べます。

一覧から README を開いて、その場でリポジトリの概要を確認できます。検索結果の統計では、スターの合計や主要言語ごとのリポジトリ数が分かります。

リポジトリの情報は Octokit を使って GitHub API から取得しています。検索語や絞り込み条件は nuqs で URL に反映し、リンクを開き直したときに同じ条件で一覧を表示できるようにしました。
