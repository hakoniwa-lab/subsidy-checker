# 給付金・補助金診断アプリ(スキルアップ・副業向け) MVP

スキルアップ・副業を考えている個人向けに、5つの質問に答えるだけで使えそうな給付金・補助金を診断するWebアプリ。ビルドツール不要のVanilla HTML/CSS/JS。

## ローカルでの動作確認

```
cd subsidy-checker
python -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開く。`index.html` を直接ダブルクリックしても動作する(`js/data.js` にデータを埋め込み済みのため `fetch` は使っていない)。

## ファイル構成

```
subsidy-checker/
├─ index.html          … 診断フォーム+結果表示のSPA本体
├─ .nojekyll             … GitHub PagesのJekyll処理を無効化(空ファイル)
├─ robots.txt            … sitemap.xmlの場所を記載(生成)
├─ sitemap.xml           … 全ページのURL一覧(生成)
├─ css/style.css        … ライト/ダーク対応スタイル(CSS変数)
├─ js/
│   ├─ data.js           … SUBSIDIES配列(data/subsidies.jsonのコピー、グローバル変数として埋め込み)
│   ├─ regions.js         … 都道府県コード⇔ラベル変換表(ブラウザ/Node両対応)
│   ├─ match.js           … タグベースのスコアリングによるマッチングエンジン(純粋関数、DOM非依存)
│   ├─ quiz.js            … 質問フロー・状態管理・DOM描画
│   └─ render.js          … 結果カードのDOM生成(詳細ページへのリンク含む)
├─ data/subsidies.json  … データの原本(人間が編集する場所)
├─ scripts/
│   └─ generate-seo-pages.js … SEO用の制度別静的ページ・一覧・sitemap.xml・robots.txtを生成するスクリプト
└─ seido/                … 生成されるSEOページ(制度ごとの個別ページ+一覧ページ)
    ├─ index.html          … 制度一覧(カテゴリ別)
    └─ {id}/index.html     … 制度ごとの詳細ページ(125件)
```

## データの更新手順

1. `data/subsidies.json` を編集する(スキーマは既存のオブジェクトを参照)。
2. 編集後、`js/data.js` を更新する(`const SUBSIDIES = ` を先頭に付けてJSONをそのまま貼り付けるだけ)。以下のコマンドでも生成できる:
   ```
   printf 'const SUBSIDIES = ' > js/data.js
   cat data/subsidies.json >> js/data.js
   printf ';\n' >> js/data.js
   ```
3. `node --check js/data.js` で構文チェック、下記の動作確認コマンドでマッチングロジックが壊れていないか確認する。
4. SEO用の個別ページ・一覧・sitemap.xml・robots.txtを再生成する:
   ```
   node scripts/generate-seo-pages.js
   ```
   このコマンドは`seido/`フォルダを一度削除してから作り直すため、`id`を変更・削除した制度がある場合は古いURLのページが自動的に消える(以後404になる)。運用上`id`は変更しないことを推奨。新しい`category`を追加した場合は`scripts/generate-seo-pages.js`内の`CATEGORY_KEYWORDS`にも追加しないとスクリプトがエラーで停止する(未登録カテゴリが一覧ページから漏れるのを防ぐための安全策)。
5. `node --check scripts/generate-seo-pages.js`で構文チェック、`git status`で`seido/`配下の追加・削除件数が想定通りか確認してからコミットする。

> GA4の計測タグ(`G-WTBHV5QYG3`)は`generate-seo-pages.js`の`GA_TAG`から各ページに出力される。テンプレートを触るときに消さないこと(2026-09-27に一度、生成でseido配下142ページからタグが消えた)。

### tagsフィールドの語彙

- `employment_status`: `employee` / `part_time` / `self_employed` / `unemployed_recent` / `student`(空配列は制限なし)
- `purpose`: `skill_up` / `side_job` / `career_change` / `startup` / `family_support`(子育て) / `housing`(住宅) / `medical`(医療費)(2026-07-31追加)
- `region`: `nationwide` または都道府県コード(例: `tokyo`, `osaka`, `fukuoka`)
- `gender`: `any` または `female` / `male`
- `age_range`: `[最小年齢, 最大年齢]`。制限なしは `[null, null]`
- `requires_employment_insurance`: 雇用保険の加入(通算1年以上等)が要件の制度は `true`

### priorityの向き

`data/subsidies.json`の`priority`は**1が最重要・数字が大きいほど重要度が低い**(1=教育訓練給付金等の全国共通の主要制度、3以降=都道府県の細かい制度)。`js/match.js`はスコア同点時に`priority`の小さい順で並べる。**2026-09-28にこのタイブレークの向きが逆(大きい数字が先)になっていた不具合を修正した**。重要度の低い制度が同点で上位に出ていたため。career-checker/insurance-checker/sidejob-checkerも同じ向きに揃えてある。

制度情報は手動キュレーションのため、公開前・定期的に一次情報(各省庁・自治体公式サイト)で内容を確認すること。

**2026-07-31、「子育て」「住宅」「医療費」ジャンルを全国レベルで追加(125件→143件)**: `purpose`の選択肢に`family_support`/`housing`/`medical`を追加し、それぞれ全国共通で使える主要制度を計18件追加した(子育て6件+ひとり親支援1件[児童扶養手当]、住宅5件、医療費6件)。都道府県・市区町村独自の上乗せ制度(こども医療費助成の自治体差、家賃補助の地域差等)は対象外とし、将来のフェーズで扱う。

調査時に判明した「事業主向け助成金」(建設業・運送業の技能実習コース助成金等)や「都道府県ごとに金額が大きく異なる修学資金貸付」(保育士・看護師の修学資金貸付制度)は、個人向け診断という本アプリの性質・データ精度の観点から今回は見送った。前者は労働者本人が直接申請できないため、後者は「全国共通」として単一の金額を出すと不正確になるため。

**match.jsのスコアリングを調整(2026-07-31)**: `purpose`一致の加点を3点→6点に引き上げた。理由: `housing`/`medical`/`family_support`は対象を広く取るため`employment_status`や`requires_employment_insurance`による絞り込みタグを持たない制度が多く、そのままだと「雇用保険必須」という無関係な制度が雇用形態・雇用保険の加点(最大5点)だけで目的一致制度(旧3点)を上回ってしまう不具合があった。既存の`skill_up`等は変更後もスコア上位の顔ぶれに回帰なし(検証済み)。

**2026-07-28に一次情報で裏取り済み、修正した点**:
- 東京都DXリスキリング助成金: 個人事業主・法人代表者本人は受講対象外(受講できるのは雇用する従業員のみ)と判明。`employment_status`から`self_employed`を削除、`conditions_text`を修正。公式URLをR8年度版に更新・403エラーは解消済み。
- 大阪府スキルアップ支援金: 対象者は「国の教育訓練給付金の対象とならない人(雇用保険未加入・加入期間1年未満・離職後1年超等)」であり、会社員一般が広く使える制度ではないと判明。`employment_status`から`employee`を削除、`conditions_text`を修正。
- 小規模事業者持続化補助金<創業型>: 副業の場合は開業届を提出し事業所得として営んでいることが必要(雑所得扱いの副業収入は対象外)と判明。`conditions_text`に追記。
- マナビDX女性向け講座: 受講料支援額は講座ごとに異なることを確認、`benefit_max_yen`を`null`のままとする判断は妥当と確認。

引き続き、公開前には全件を再度一次情報で確認することを推奨する(特に金額・期限は毎年度更新される可能性が高い)。

**2026-07-29に地域カバレッジを拡充**: 18件→32件。神奈川・愛知・埼玉・千葉・北海道・兵庫・宮城の7道府県を各2件追加(創業・開業支援7件、女性支援6件、自治体リスキリング支援2件、求職者支援1件)。全て一次情報(道府県庁・外郭団体公式サイト)で確認済みだが、以下は次回募集時期の確認が必要:
- 千葉県「ちば創業応援助成金」: 令和8年度分は締切済み(例年4月頃募集)。
- 兵庫県「起業家支援事業」: 直近募集が終了しており次回募集時期は要確認。
- 埼玉県「社会課題解決型創業支援プログラム」: 令和8年度の募集有無・後継プログラムの存在が未確定。

なお「創業予定」を条件に含む制度(千葉・北海道・兵庫・宮城)は、`employment_status`に`employee`も含めている(まだ会社員のまま創業準備中の人も対象になるため)。一方、愛知県の制度は「開業登記済みの個人事業主・法人代表者」が対象と明記されているため`self_employed`のみ。新しい都道府県データを追加する際は、条件文が「予定を含む」かどうかで`employment_status`にemployeeを含めるか判断すること。

**2026-07-29に全47都道府県+全国区分カテゴリまで拡充完了**: 32件→125件。残り37都道府県すべてを地域ブロック単位(東北5県・北関東甲信越6県・北陸東海6県・近畿4県・中国四国9県・九州沖縄7県)で並列リサーチし、各1〜3件を追加。加えて全国対象の新カテゴリ(高年齢雇用継続給付、教育訓練支援給付金、国民年金保険料免除・納付猶予制度、障害者職業能力開発校、再就職手当、高年齢求職者給付金)を6件追加。全て一次情報(都道府県庁・外郭団体・厚生労働省等の公式サイト)で確認済み。

- 「創業・開業支援」と「副業・兼業人材マッチング支援(プロフェッショナル人材戦略拠点)」はほぼ全都道府県に存在することを確認。ただしプロフェッショナル人材戦略拠点は**個人への直接金銭給付がなく、無料相談・マッチングのみ**という制度が大半(`benefit_max_yen: null`で統一)。
- 一部制度(熊本・鹿児島・沖縄の創業支援補助金など)は「既に開業している人は対象外」と明記されており`employment_status`が`["employee"]`のみになっている。地域によって「創業予定者のみ」「開業済みのみ」「両方可」がバラバラなので、追加時は必ず原文の条件を確認すること。
- 千葉・兵庫・熊本・大分・鹿児島・宮崎の創業系補助金は年度ごとの公募制のため、直近の公募が終了している可能性がある(例年継続実施されている制度として掲載)。次年度公募時期の確認は継続課題。
- リサーチ中、背景並列実行させたエージェントの一部が実際の調査を完了させず「調査中です」という報告だけで停止する不具合が複数回発生した(サブエージェント内でさらに別エージェントに委譲する挙動が原因と推測)。再実行時は「自分自身で完結させ、進捗報告だけで終わらせないこと」と明示的に指示することで解決した。同様の大規模並列リサーチを行う際は、事前にこの一文を含めることを推奨する。

## SEO用の個別ページ(2026-07-29追加)

診断アプリ本体はSPAでクローラーが個々の制度情報を直接インデックスできないため、`scripts/generate-seo-pages.js`で制度ごとの静的ページを機械生成している。

- `subsidy-checker/seido/{id}/index.html`: 制度1件ごとの詳細ページ。title/meta description/canonical/JSON-LD(`GovernmentService`)付き、診断アプリへの誘導CTAあり。
- `subsidy-checker/seido/index.html`: カテゴリ別に全件を一覧できるページ(JS任意の絞り込み入力欄付き)。
- `sitemap.xml`・`robots.txt`: 生成スクリプトが自動作成。
- `js/render.js`の結果カードにも「この制度の詳細ページを見る」という内部リンクを追加し、診断アプリ↔個別ページの内部リンク構造を作っている。
- タイトルタグは60字を超える場合、制度名の末尾の括弧書き(通称・愛称)を落として短縮する(`buildTitle`、2026-07-31実装)。H1見出し(本文側)は省略せず正式名称のまま表示する。
- マネタイズ導線(`related_offers`)は個別ページ側でも`scripts/generate-seo-pages.js`内の`buildOfferLinks`(js/render.jsと同等のロジック)で描画される(2026-07-29実装)。
- デプロイ後はGoogle Search Consoleに`sitemap.xml`を送信することを推奨(今回のスコープ外、手動作業)。

## 計算機つきの解説記事(guide/、2026-10-12追加)

`guide/` の記事は手書きのもの(danna-ikukyu-tottehoshii・taishoku-kyufukin-ayashii)と、`C:/dev/tool-dev/tools/money-articles/build_*.py` で生成するものがある。生成する記事は手で直さず、build を直して流し直す(共通の枠は `kit.py`)。

- `guide/juminzei-hikazei-nenshu/`(build_hikazei.py) … 住民税非課税になる年収。1〜3級地×扶養人数、給与のみ(2025年の収入/2026年の収入)・年金のみ(65歳以上/未満)の早見表と判定機。2026年の収入から給与所得控除の最低額が65万→74万円。練馬区(1級地)・柏市(2級地)の公表表と一致を確認
- `guide/nenkin-seikatsusha-shienkyufukin/`(build_shienkyufu.py) … 年金生活者支援給付金。令和8年度は基準額5,620円・所得基準826,500円(昭和31年4月1日以前生まれ824,100円)・補足的は926,500円まで。毎年4月に額を入れ直す
- `guide/taishokugo-kenkohoken/`(build_kenpo.py) … 任意継続と国保の比較。協会けんぽの都道府県別料率(令和8年度)・任意継続の上限32万円・国保は東京23区(大田区の料率)が既定。非自発的失業の100分の30と均等割の7・5・2割軽減を計算に入れる
- `guide/kogaku-ryoyohi-jogen/`(build_kogaku.py、2026-10-13) … 高額療養費の上限額。2026年8月診療分からの限度額と年間上限(8月〜翌7月、申請は2027年8月から)、70歳以上の外来の上限。協会けんぽ・豊中市(後期高齢者)の表と全区分一致。**2027年8月に所得区分の細分化**が予定
- `guide/iryohi-kojo-ikura/`(build_iryohi.py、2026-10-13) … 医療費控除でいくら戻るか＋セルフメディケーション税制との比較。2025年分と2026年分で基礎控除が違う(令和8・9年分は最大104万円、令和10年分から特例が外れる)。社会保険料の既定は年収から標準報酬月額で計算(10-14に年収の15%から変更)
- `guide/sankyu-ikukyu-okane/`(build_sankyu.py、2026-10-13) … 出産手当金・育児休業給付金・出生後休業支援給付金・社会保険料の免除を、予定日と月給から期間つきで。育休給付の賃金日額の上限は2026年8月〜2027年7月が16,540円(毎年8月に変わる)
- `guide/jido-teate-sogaku/`(build_jido.py、2026-10-13) … 児童手当の総額。2024年10月分からの制度だけで数える。3歳の誕生月までが1.5万円(児童手当法9条3項で確認)、第3子は22歳の年度末までの子で数える
- `guide/jido-fuyo-teate/`(build_fuyo.py、2026-10-14) … 児童扶養手当。令和8年度は全部支給48,050円・係数0.0264029(毎年4月に変わる。一次資料は都道府県の「しおり」)。同居の親など(扶養義務者)の所得も1人ずつ判定でき、控除(医療費控除・寡婦・ひとり親)も入れられる
- `guide/shitsugyo-hoken-keisan/`(build_shitsugyo.py、2026-10-14) … 失業保険の基本手当日額・総額・再就職手当。計算式と上限は2026年8月1日〜(毎年8月に変わる)。所定給付日数は `retirement-simulator/js/taishokubi.js` の tbBenefit を読み込んで使う(写さない。taishokubi.js の画面の処理は tb-form がないページでは動かない)
- `guide/shobyo-teate/`(build_shobyo.py、2026-10-14) … 傷病手当金。待期3日・通算1年6か月。休業中も払う社会保険料と住民税を引いた「手元に残る額」を出す
- `guide/kokumin-nenkin-menjo/`(build_menjo.py、2026-10-14) … 国民年金の免除・納付猶予の判定。本人・配偶者・世帯主、失業特例、障害者・寡婦・ひとり親の135万円。同日、解説ページの「給与収入およそ122万円」(給与所得控除55万円時代の値)を132万円/141万円に直した
- `guide/kounenrei-keizoku/`(build_kounen.py、2026-10-14) … 高年齢雇用継続給付。2025年4月以降に60歳=64%以下で10%(式は厚労省の計算式PDF)、それ以前=61%以下で15%。同日、解説ページの「61%以下で10%」「年金停止は最大6%」の誤りを64%・4%(旧制度は6%)に直した
- 同日、失業保険の計算機に65歳以上(高年齢求職者給付金。日額は30歳未満と同じ上限・給付率=雇用保険法37条の4・16条)、正当な理由のある自己都合、雇い止め(2027年3月31日までの離職は会社都合と同じ日数)、就職困難者の日数を足した
- `guide/jutaku-loan-kojo/`(build_jutaku.py、2026-10-14) … 住宅ローン控除。2026・2027年入居の借入限度額と控除期間(国税庁No.1211-1/1211-3の令和8年4月1日現在の表)。年末残高は元利均等で出し、所得税→住民税(課税総所得金額等の5%・最高97,500円)の順に引いて「引ききれない額」を出す。税額は2026年分の決まりで13年間同じとして計算
- 計算はすべて `js/kurashi-calc.js`(ブラウザとNodeの両方で読む)。記事の表も build がこれを node で呼んで出すので、計算を直せば表も直る
- sitemap は `scripts/generate-seo-pages.js` が `guide/` を走査して拾う
- `data/subsidies.json` の `calculator`(guide へのパス)がある制度は、診断結果のカードと `/seido/` 一覧に「自分の場合の金額を計算する」リンクが出る(render.js の buildCalculatorLink・generate-seo-pages.js)。計算機つきの記事を足したら、該当する制度に `calculator` を足す
- 毎年の見直し(額が変わる時期)は `C:\Users\tsuki\.claude\skills\site-checkup\annual-checks.md` と `tools/money-articles/README.md` にまとめてある

## マッチングロジックの手動テスト

```
node -e "
const fs = require('fs');
const vm = require('vm');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/data.js','utf8'), ctx);
vm.runInContext(fs.readFileSync('js/match.js','utf8'), ctx);
const answers = {employmentStatus:'employee', employmentInsurance:'yes', ageRange:'25-34', purpose:'skill_up', region:'tokyo', gender:'skip'};
const r = vm.runInContext('matchSubsidies(SUBSIDIES, ' + JSON.stringify(answers) + ')', ctx);
console.log(r.results.map(x => x.name + ' (score=' + x.score + ')').join('\n'));
"
```

## マネタイズ導線

- 各制度の `related_offers` フィールド。`{label, url, type}` 形式のオブジェクトの配列で、結果カード・SEO個別ページの両方に「PR」バッジ付きボタンとして自動表示される(`js/render.js` / `scripts/generate-seo-pages.js` それぞれの `buildOfferLinks`)。2026-07-29にA8.net案件(purpose=`side_job`にクラウディア、purpose=`career_change`にIT求人ナビ フリーランス・社内SE転職ナビ)を実装。リンクは`rel="noopener sponsored"`を付与し、フッターにもプロモーション表記あり(景品表示法のステマ規制対応)。
- `related_subsidy_ids` フィールド: 関連する他制度のIDを列挙した配列(旧`related_offers`から改名、2026-07-29)。2026-07-31に結果カード・SEO個別ページ両方で「関連する制度」セクションとして描画するようにした(`js/render.js`/`scripts/generate-seo-pages.js`の`buildRelatedSubsidiesSection`)。現状125件中17件のみ値が入っている(残りは空配列)。
- クロスリンクバナー: `purpose`の回答が`side_job`ならsidejob-checkerへ、`career_change`ならcareer-checkerへのバナーを結果カードに表示する(`js/render.js`の`buildCrossLinkBanner`、2026-07-31実装)。SEO個別ページ側は回答の代わりに該当制度自身の`tags.purpose`配列で同様に判定する(`scripts/generate-seo-pages.js`)。sidejob-checker/career-checker側にも同様の相互リンクを実装済みで、3アプリ間で双方向にたどれる。
- 結果一覧下部の `#ad-slot-result-bottom`(広告プレースホルダ、現在は空)。
- 診断結果画面のメールリード獲得フォーム(`#lead-form`)。2026-08-01にButtondown(ニュースレター配信サービス、アカウント名`hakoniwalab`)と接続。フォームの`action`は`https://buttondown.com/api/emails/embed-subscribe/hakoniwalab`固定で、送信後はポップアップウィンドウでButtondownの購読完了ページ(`https://buttondown.com/hakoniwalab`)が開く(Buttondown公式の埋め込みフォームパターンをそのまま採用)。同じフォームをtakehome-calculator/furusato-simulatorにも設置済み(sidejob-checker/career-checker/insurance-checkerには未実装)。

新しいアフィリエイト案件を追加する場合は、`data/subsidies.json`の該当制度(または該当`purpose`タグを持つ全制度)の`related_offers`配列に`{label, url, type}`オブジェクトを追加し、`js/data.js`の再生成(上記手順)と`node scripts/generate-seo-pages.js`の再実行を行う。

**2026-07-31、housing/medical/family_support向けA8.net案件を実装(14件)**: ハピタスリフォーム(`mirai-eco-jutaku-2026`)、保険マンモス(医療費助成6件全て)、ベビープラネット(子育て支援7件全て)、CampusTop(子育て支援のうち教育文脈の3件)。

**2026-11-14、保険マンモスを外した**(A8 掲載停止依頼、2026-11-30 18:00 終了)。医療費助成6件のうち、高額療養費・傷病手当金・医療費控除・高額医療高額介護合算の4件は保険見直し本舗(A8 承認済み、insurance-checker と同じリンク)に差し替え、自立支援医療・指定難病医療費助成の2件は外すだけ(治療中の病気がある人に保険の見直し相談を出すのは合わないため)。外した2件は広告が無くなり、詳細ページの冒頭PR表記も生成で消える。

## デプロイ

`subsidy-checker/` フォルダをそのままGitHub Pages等の静的ホスティングにpushすれば公開できる(ビルド工程不要)。

## 2026-10-21 広告のあるページの冒頭の PR 表記

A8 の案件ページに「広告とわかる表示をファーストビュー等にわかりやすく(無いと提携解除の可能性)」とあるので、広告(A8・アクセストレード・バリューコマース)のあるページの見出しの直下に `<p class="pr-note">…プロモーション(広告)が含まれます。</p>` を出した(CSS は css/style.css の `.pr-note`。`.app-header` の直後は中央寄せ)。各リンクの「PR」バッジとフッターの注記はそのまま。**新しく広告を入れるページにも同じ1行を入れる。**

- index.html(診断結果の広告は js が出すが、ヘッダーは結果画面でも残るのでヘッダー直下に置いた)
- seido/ の139ページ: `scripts/generate-seo-pages.js` が、related_offers に official 以外があるときだけ出す(記事ありの版は見出しの下、薄いテンプレページはパンくずの下)
- guide/ の計算機つき6本(jido・jutaku・kogaku・kounen・sankyu・kenpo): `tools/money-articles/kit.py` の `page()` が、本文に px.a8.net があれば自動で出す
