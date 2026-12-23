# 集客・SEO 普及チェックリスト（人間側の手順）

最終更新: 2026-12-24  
対象サイト: `https://www.mitsukabose.jp`（インバウンド・多言語サイト）

サイト側の SEO 施策（`/ja`, `/miso-ramen-osaka`, `/zh-tw`, `/zh-cn`, `/ko`, `hreflang`, `sitemap.xml`, `llms.txt`, 構造化データ, WAF）は反映済みです。  
以下は **外部サービスの管理画面や店頭で人間が操作する必要がある手順** です。上から順にやると効果が高いです。

---

## 1. Google Search Console（最優先・約5分）

ドメイン認証用の DNS TXT レコードは設定済みです。

1. [Google Search Console](https://search.google.com/search-console) で `mitsukabose.jp`（ドメインプロパティ）を開く。
2. 左メニュー **「サイトマップ」** → `https://www.mitsukabose.jp/sitemap.xml` を送信（送信済みなら再送信）。
3. 上部の **「URL 検査」** から以下の URL を1件ずつ入力し、**「インデックス登録をリクエスト」** を押す：
   - [ ] `https://www.mitsukabose.jp/ja`（大阪 ラーメン・味噌ラーメン 日本語ガイド）
   - [ ] `https://www.mitsukabose.jp/miso-ramen-osaka`（英語 味噌ラーメンガイド）
   - [ ] `https://www.mitsukabose.jp/zh-tw`（繁體中文ガイド）
   - [ ] `https://www.mitsukabose.jp/zh-cn`（简体中文ガイド）
   - [ ] `https://www.mitsukabose.jp/ko`（韓国語ガイド）
   - [ ] `https://www.mitsukabose.jp/ramen-near-itami-airport`（伊丹空港ガイド）
   - [ ] `https://www.mitsukabose.jp/vegan-ramen-osaka`（ヴィーガンラーメンガイド）

---

## 2. Google ビジネスプロフィール（Googleマップ・効果大）

インバウンド客・国内客ともに最初に見るのは Google マップです。

1. Google ビジネスプロフィールの管理画面を開く。
2. **「プロフィールを編集」→「連絡先」**
   - **ウェブサイト**: `https://mitsukabose.com` のままでOK（日本語公式サイト）。
3. **「メニュー」または「予約・メニューのリンク」**
   - [ ] **メニューのリンク** に `https://www.mitsukabose.jp/menu` を設定する（写真・英語・アレルゲン・ヴィーガン表記付きで外国人にも分かりやすい）。
4. **「属性（サービスオプション）」を確認・有効化**
   - [ ] ベジタリアンメニューあり / ヴィーガンメニューあり
   - [ ] クレジットカード / 電子マネー / NFCモバイル決済
   - [ ] 家族連れにおすすめ / 子ども向けメニューあり
5. **最新情報（投稿）**
   - [ ] 英語・日本語併記で「伊丹空港からモノレール1駅・スーツケースOK・ヴィーガン＆グルテンフリー対応」を1本投稿し、リンク先に `https://www.mitsukabose.jp/` を設定する。

> **注意（ポリシー）**: Googleマップの口コミ投稿を条件にした無料特典（味噌サンプル進呈など）は Google のガイドライン違反（レビュー削除やアカウント停止リスク）になるため避けてください。サイト上の該当記載は削除済みです。

---

## 3. 外部ディレクトリ・SNS からの導線（被リンク＆指名流入）

- [ ] **HappyCow**（[Mitsukabozuhonten ページ](https://www.happycow.net/reviews/mitsukabozuhonten-osaka-325185)）
  - オーナー編集または情報更新リクエストで、Website に `https://www.mitsukabose.jp/vegan-ramen-osaka`（または `https://www.mitsukabose.jp/`）を登録する。
- [ ] **Instagram（`@mitsukabose.official`）**
  - プロフィールのリンク一覧に `English / Multilingual Menu` として `https://www.mitsukabose.jp/menu` を追加する。
  - ストーリーズのハイライトに「English Menu」「From Itami Airport」「Vegan Ramen」を作ってリンクを貼る。
- [ ] **TripAdvisor / 食べログ（インバウンド向けページ）**
  - 店舗公式情報として `https://www.mitsukabose.jp/` を追記できる欄があれば設定する。
- [ ] **公式サイト（`mitsukabose.com`）**
  - すでにトップから `https://www.mitsukabose.jp/` へのリンクあり。可能なら「English / 中文 / 한국어 Menu」のように多言語対応であることが一目で分かる文言にする。

---

## 4. 店頭・オフライン導線（じわじわ効く）

- [ ] **店頭・テーブルの外国人向けメニュー QR コード**
  - 遷移先を `https://www.mitsukabose.jp/menu`（または多言語選択しやすいトップ `https://www.mitsukabose.jp/`）に統一する。
  - 来店客がスマホで使うことでアクセス実績・ブックマーク・SNS共有が自然に増える。
- [ ] **多言語案内 POP（任意）**
  - 店頭入口に「English / 中文 / 한국어 Menu (QR)」「Suitcases Welcome」「Vegan & Gluten-Free Options」を小さく掲示。

---

## 5. 月1回の振り返りポイント（5分）

- **Cloudflare Web Analytics**（`mitsukabose.jp`）で以下を確認：
  - 日別 PV・国別（JP / US / TW / HK / CN / KR）の伸び
  - 新設ページ（`/ja`, `/miso-ramen-osaka`, `/zh-tw`, `/zh-cn`, `/ko`, `/vegan-ramen-osaka`, `/ramen-near-itami-airport`）への流入
- **Google Search Console** の「検索パフォーマンス」で以下を確認：
  - 「大阪 味噌ラーメン」「大阪 ラーメン」「伊丹空港 ラーメン」「vegan ramen osaka」「miso ramen osaka」などの表示回数・掲載順位・クリック率
  - 表示回数は多いのにクリック率が低いクエリがあれば、該当ページのタイトルとディスクリプションを調整する。
