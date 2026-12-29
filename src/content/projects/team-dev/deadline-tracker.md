---

title: "課題の締切を管理する Web アプリ"
category: team-dev
order: 2
summary: "締切までの残り時間を色分けし、締切が近づくと通知します。データベース操作と課題の検索・並べ替えを担当しました。"
featured: 1
repository: "https://github.com/2023AIT-OOP2-G02/Deadline_Memo_web_app"
screenshots:

- image: "../../../images/deadline-tracker.png"
  alt: "締切までの残り時間を表示する課題一覧"

# 実装メモ（遷移先を取得するためだけの POST が残った経緯）

# デバッグ画面の試作では、ブラウザーの localStorage に保存したユーザーIDを POST し、Flask がそのリクエストの中で課題データを取得していた。

# 画面描画用の GET ルートを追加した結果、データ取得と描画は GET が担い、POST は url_for() で生成した遷移先を JSON で返す役割だけになった。

# この方式は、固定のユーザーIDを使っていたトップページをユーザーごとの表示に直す際に使われ、その後、削除画面にも採用された。

# 当時は AI による修正支援を使っていなかった。デバッグで動作を確認した処理を流用して、修正範囲を抑えたかったのではないか、という振り返り。

# この構成では、一覧や削除画面を開くたびに URL を取得するための POST が1回発生する。

# 初期の試作 https://github.com/2023AIT-OOP2-G02/Deadline_Memo_web_app/commit/ac8642b2fbf9391256b39ef2cddc4a77c783f7c3

# GET ルートの追加 https://github.com/2023AIT-OOP2-G02/Deadline_Memo_web_app/commit/40de9158685ba34becde2429579fa53ed321b0c0

# トップページへの適用 https://github.com/2023AIT-OOP2-G02/Deadline_Memo_web_app/pull/37

# 削除画面への適用 https://github.com/2023AIT-OOP2-G02/Deadline_Memo_web_app/pull/49

---

大学の授業の自由課題として、課題のメモと締切を一か所で管理できる Web アプリをチームで開発しました。課題一覧では、締切までの残り時間をカウントダウンで表示し、残り時間に応じて色を変えることで、どの課題の締切が迫っているかをひと目で確認できます。締切が近づくと、ブラウザーに通知が届きます。

#### 担当した実装

バックエンドを担当しました。課題データは SQLite に保存し、SQLAlchemy を使ったデータベース操作を一つのクラスにまとめました。アプリケーション内の各処理から共通の方法でデータベースを扱えるようにし、課題の検索と並べ替えも実装しました。

#### 使用技術

Python、Flask、SQLite、SQLAlchemy

#### 今後の改善

今後は、ログイン機能と課題の共有機能の追加を検討しています。不要なリダイレクトを減らし、画面遷移を整理することも改善課題です。
