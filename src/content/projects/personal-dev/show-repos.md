---

title: "GitHubのpublicなリポジトリを確認できるアプリケーション"
category: personal-dev
order: 3
summary: "Octokit で取得した GitHub の公開リポジトリを一覧表示するアプリ。"
repository: "https://github.com/k22036/show-repos"
screenshots:

- image: "../../../images/show-repos.png"
  alt: "GitHubの公開リポジトリ一覧"

---

#### 使用技術

- Next.js

このアプリケーションは，GitHubのpublicなリポジトリを確認できるアプリケーションである．標準では私自身のリポジトリが表示されるようになっている．他のユーザーのリポジトリを確認したい場合は，プログラムを変更する必要がある．

表示しているデータは，octokitを使って取得している．アプリケーションを使うためには，GitHubのトークンが必要である．
