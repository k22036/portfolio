---

title: "InfoFlow Mobile｜分散型 IoT 基盤の iOS 対応（卒業研究）"
category: team-dev
order: 4
summary: "分散型 IoT 基盤 InfoFlow を iOS に拡張するため、Swift でフロー実行エンジンと処理定義の同期機能を実装しました。"
research: true
---

本研究では、分散型 IoT 基盤「InfoFlow」を iOS に拡張するため、「InfoFlow Mobile」を設計・実装しました。iPhone は InfoFlow のノードとして動作し、端末で取得した位置情報などを配信できるほか、他のノードからデータを受信できます。

#### 研究背景

IoT 機器の増加に伴い、センサーデータをクラウドに集約する構成では、通信量の増大や通信遅延が課題となります。所属研究室が開発した InfoFlow は、「情報流」の考え方に基づく分散型 IoT 基盤です。クラウドが機器の管理と処理定義の配信を担い、各ノードはデータを直接やり取りし、複数のデータの流れを組み合わせてリアルタイムに処理します。

例えば、温度を測るノードと湿度を測るノードは、計測値をそれぞれ処理ノードに送ります。処理ノードは、受信した二つのデータの流れを組み合わせて不快指数を算出し、空調を制御するノードへ送ります。

従来の InfoFlow は Raspberry Pi などの Linux 機器を対象としており、スマートフォンのセンサーデータを活用することが困難でした。

#### 設計と実装

InfoFlow では、どのデータを受け取り、どのように処理し、どこへ送るかを「フロー」として定義します。従来の InfoFlow ノードは、データ処理向けの開発ツール「Node-RED」を使ってフローを実行します。

Node-RED を iOS 上で動作させることが難しいため、InfoFlow Mobile ではフロー実行エンジンを Swift で実装しました。既存の定義を再利用できるよう、フロー定義の JSON 形式と、処理の間でデータを受け渡すメッセージの形式を Node-RED に合わせました。

iOS では、アプリがサスペンド状態に移行すると gRPC 接続を維持できません。この制約に対応するため、アプリの動作中は gRPC でクラウドから処理定義を受信し、サスペンド時は APNs（Apple Push Notification service）のサイレントプッシュを用いて処理定義を同期・保存する仕組みを実装しました。アプリの復帰後に、保存した処理定義を読み込んでフローの実行を開始します。

#### 研究実績

- 卒業論文「モバイル利用を想定した分散型情報流通プラットフォーム InfoFlow における iOS 機能の研究」（2026 年 2 月）
- “Distributed Dataflow Execution and Location-Aware Node Discovery for IoT Services”, 2026 IEEE 15th Global Conference on Consumer Electronics（GCCE）, 2026 年 10 月（査読付き国際会議論文、共著）。[論文情報（IEEE Xplore）](https://doi.org/10.1109/gcce70022.2026.11819460)
