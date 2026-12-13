---

title: "教室の使用状況を確認できるアプリケーション"
category: personal-dev
order: 2
summary: "大学のシラバスから時間割データを取得し、教室の使用状況を確認できるようにしました。"
featured: 3
repository: "https://github.com/k22036/check-used-room"
screenshots:

- image: "../../../images/check-room-home.png"
  alt: "教室の使用状況を確認するアプリのトップ画面"
- image: "../../../images/check-room-page.png"
  alt: "教室の使用状況一覧"

---

#### 使用技術

- Next.js

このアプリケーションは，vercelを使ってデプロイしている．教室の使用状況を確認できるアプリケーションである．大学に残って，勉強等がしたい時に，空いている教室がわかると便利なため作成した．

データは，pythonでシラバスからスクレイピングした．そのデータは，json形式で保存している．

サクッと作成できたが，よくわからない文字をパースするのが少し大変でした．
