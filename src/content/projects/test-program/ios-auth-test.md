---

title: "iosからサーバーの認証を利用できるかの検証用リポジトリ"
category: test-program
order: 4
summary: "iOS アプリから Flask サーバーを経由し、Firebase Authentication でユーザー登録を検証。"
repository: "https://github.com/k22036/ios-auth-test"
---

#### 使用技術

- 言語: python, Swift
- フレームワーク: Flask

サーバー側では，signupのみ実装している．認証には，Firebase Authenticationを使用している．ios側では，signupができるようなUIのみ準備しており，正しくsignupできるかの検証を行った．
