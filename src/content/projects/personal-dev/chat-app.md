---

title: "チャットアプリケーション"
category: personal-dev
order: 2
summary: "登録ユーザー同士で1対1のメッセージをやり取りできるチャットアプリ。"
repository: "https://github.com/k22036/final-chat-app"
screenshots:

- image: "../../../images/chat-app-home.png"
  alt: "最近のトークと登録ユーザーの一覧が並ぶログイン後のホーム画面"
- image: "../../../images/chat-app.png"
  alt: "吹き出しで表示した会話履歴とメッセージ入力欄があるトーク画面"

---

#### 使用技術

- PHP、Laravel、Laravel Breeze
- Blade、Tailwind CSS、Vite
- PostgreSQL（Supabase）

Laravel の MVC 構成とSupabaseを使った開発を学ぶために作りました。アカウントの登録とログインには Laravel Breeze を使っています。ログイン後はユーザー一覧から相手を選んで1対1のトークを始められます。ホームの「最近のトーク」には最新のメッセージの抜粋と更新日時が表示され、会話の続きを開けます。

参加者と最終更新日時はルームごとに記録し、メッセージはルーム ID に紐づけて保存しています。ホームでは更新が新しいルームから、トーク画面ではメッセージを送信日時の古い順に表示します。参加者は登録時に発行したユーザー ID で識別するため、メールアドレスを変更しても同じ会話履歴を開けます。
