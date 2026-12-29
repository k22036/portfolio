---

title: "nanoRelation｜すれ違い通信と子どもの見守り"
category: team-dev
order: 1
summary: "友人とのすれ違いや、子どもが保護者から離れたことを通知する IoT システム。サーバー実装に加え、iOS アプリの通信・検知・通知を担当しました。"
repository: "https://github.com/nanocom2024/nanoRelation_Server"
screenshots:

- image: "../../../images/nano-relation-street-pass.png"
  alt: "すれ違いを検知し、「誰かとすれ違いました」と表示する iOS アプリの画面"
- image: "../../../images/nano-relation-child-alert.png"
  alt: "「子供が離れました」と表示する保護者の見守り画面"

# 記録用メモ

# すれ違い通知には相手の名前が入り、友人詳細画面では相手ごとのすれ違い履歴を確認できる。

# 掲載画像の画面には「誰かとすれ違いました」とだけ表示される。

# 当時の記憶では、画面の切り替えを減らす意図で「誰か」という表示にした。

---

子どもの見守りと友人とのすれ違い検知を組み合わせた IoT システム「nanoRelation」を 3 人のチームで開発しました。小型 IoT デバイスの Leafony、iOS アプリ、サーバーで構成され、2024 年の第 5 回ナノコン応用コンテストで奨励賞を受賞しました。

#### 開発背景

行方不明者数が 2023 年まで 3 年連続で増加したことを背景に、周囲の人が迷子に気づける仕組みを考えました。

迷子の検知には近くにアプリの利用者が必要です。Zenly などの位置情報共有アプリの普及に着目し、普段から使ってもらえるよう、友人とのすれ違い通知機能を加えました。

#### 友人とのすれ違い検知

プライバシーに配慮し、友人同士が位置情報を常時共有せずにすれ違いを検知できるよう、Leafony が発信する iBeacon を使います。iOS アプリは、受信したビーコンの識別情報（Major・Minor）を事前にサーバーから同期したデータと端末内で照合し、登録済みの友人とすれ違ったときに通知します。

#### 子どもの見守り

見守り中は、子どもが携帯する Leafony と保護者の iPhone を Bluetooth Low Energy（BLE）で接続します。接続が切れると保護者に通知が届き、Leafony は通常時とは別の UUID で迷子検知用の iBeacon を発信します。周囲の利用者のアプリは UUID で信号を見分け、近くに迷子がいることを知らせます。保護者はアプリで検知履歴を確認でき、共有された検知地点を Google マップで開けます。

#### 担当した実装

サーバー側では、Python と Flask で API を実装しました。主な担当範囲は、Firebase Authentication を使った認証、Leafony のペアリングと iBeacon 識別情報の割り当て、友人の登録・同期、迷子の検知地点の記録・取得です。データの保存には MongoDB を使いました。

iOS アプリでは、Swift で通信やデータ管理、通知などの内部処理を実装しました。CoreBluetooth で Leafony との接続状態を監視し、CoreLocation で iBeacon を受信します。サーバーと同期した友人情報は SwiftData で端末に保存し、受信したビーコンとの照合に使います。友人とのすれ違いや見守り中の接続切断は UserNotifications で通知します。

#### 掲載資料と関連コード

- [ナノコンハンドブック 第 6 版（11 ページ）](https://www.mcpc-jp.org/pdf/nanoconhandbook6han_20250401.pdf#page=13)
- [サーバーのソースコード](https://github.com/nanocom2024/nanoRelation_Server)
- [iOS アプリのソースコード](https://github.com/nanocom2024/nanoRelation_ios)
- [Leafony 用のソースコード](https://github.com/nanocom2024/nanoRelation_Device)
