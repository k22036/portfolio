---

title: "シーザー暗号をCBCモードで暗号化，復号できるプログラム"
category: small-program
order: 3
repository: "https://github.com/k22036/cipher"
---

### 使用技術

- 言語: python

シーザー暗号をCBCモードで暗号化，復号できるプログラムである．CBCモードでは，暗号化の際に，前のブロックの暗号文ブロックと平文ブロックをXOR演算してから暗号化を行う．これにより，同じ平文ブロックでも異なる暗号文ブロックが生成される．
