---

title: "ReactをGitHub Pagesにデプロイするための検証用リポジトリ"
category: test-program
order: 2
summary: "React アプリのビルドと GitHub Pages へのデプロイを GitHub Actions で検証。"
repository: "https://github.com/k22036/react-gh-pages-test"
---

#### 使用技術

- React

ReactのプロジェクトをGitHub Pagesにデプロイするための検証用リポジトリである．mainブランチにpushすると，GitHub Actionsが走り，gh-pagesブランチにビルドされたファイルがpushされる．その後，GitHub Pagesに反映される．

この検証結果をもとに，移行前のポートフォリオをReactで作成し，GitHub Pagesにデプロイした．
