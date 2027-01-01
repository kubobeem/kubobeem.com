# kubobeem-com-redirect

`kubobeem.com/*` と `www.kubobeem.com/*` を `https://kubobeem.me/` へ 302 リダイレクトする Worker。
2026-12-24 本人指示で暫定設置。将来 .com を本丸へ移行するときはこの Worker のルートを外す。
302 なのは、301 をブラウザにキャッシュされると逆向き移行のときに困るため。

状態（2026-12-24）: Worker `kubobeem-com-redirect` と Pages プロジェクト同名（`_redirects` で 302）をデプロイ済み。Pages カスタムドメイン kubobeem.com / www.kubobeem.com 追加済みだが、CNAME 未設定で pending。現行 CF トークンは新ゾーン kubobeem.com の DNS・Workers Routes・Redirect Rules 権限がなく 403。DNS を `kubobeem-com-redirect.pages.dev` へ CNAME（プロキシON）にすれば有効化する。
更新（2026-12-24）: ダッシュボードでCNAME @/www → kubobeem-com-redirect.pages.dev（プロキシON）を追加し、両カスタムドメインActive・SSL有効。apexと *.kubobeem.com に付いていたWorker kuboes-ninjaのカスタムドメインは解除済み（Worker自体は残存）。com/wwwとも https://kubobeem.me/ へ302確認済み。
最終形: Pagesプロジェクトの `_worker.js`（pages/）が全パスを https://kubobeem.me/ へ302。`_redirects` は直接uploadでは効かず404になったため使っていない。2026-12-24に apex/www/任意パスで302実測済み。
更新（2026-12-26）: 本人指示で302リダイレクトを廃止。pages/_worker.js が全パスで200のボタンページ（kubobeem.meへリンク）を返す形に変更し、kuboes.ninja（redirect-pages/_worker.js）も同じ。apex/www/任意パス/search.kuboes.ninjaで200・ボタン実測済み。www.kuboes.ninjaだけ従来のwww→apex 301が残る。
更新（2027-01-01）: 本人指示で遊び寄りに変更。pages/_worker.js が水面シミュレーション（canvas、波・水しぶき・泡）に kubobeem.tech の文字が降ってきて浮くページを返す。kubobeem.me / kubobeem.tech / RSS リンク付き。タップで水しぶき＋文字追加、なぞると波。/icon.svg・/feed.xml は維持。デプロイは pages_direct_deploy.py kubobeem-com-redirect pages（blake3 は ~/workspace/tools/pylibs を PYTHONPATH に）。
更新（2027-01-01 その2）: 本人指示でWebGLプール（heightfield水面シミュレーション＋屈折＋コースティクス、タップ/なぞりでかき回せる、雨粒波紋）に作り替え。落ちてくるのはkubobeem.techの記事タイトルカード（/feed.xmlから取得、タップで記事を開く）。RSSボタン削除。UIはLiquid Glass（ぼかしではなくSVG feDisplacementMapのbackdrop-filter屈折＋透明感）。注意: workerのテンプレートリテラル内では \n 等のエスケープが実文字化するのでJS文字列に書かない（join("\n")でJS全滅した）。
更新（2027-01-01 その3）: プールは斜め視点の箱（角が手前、深さ1.3、奥行き1.28）。記事カードはDOM 3D変形で水面に寝かせ、着水で沈んで浮力で浮き上がり、ドラッグで沈めたり引っ張ったりでき、短いタップで記事を開く。Liquid Glassはヘッダーチップの質感が本人の合格ラインで、ボタン/カードもそれに統一（中心透明・縁だけ屈折displacement、乳白色ハイライトなし）。
GitHub: https://github.com/kubobeem/kubobeem.com （public、2027-01-01作成・push済み）
更新（2027-01-01 その4・最終形）: プール箱をやめて水平線まで広がる海（タイルなし、空と海は霧で接続）。記事立方体は本人が「もういい　記事は表示しない」で撤去し、海だけ。操作は1本指かき回し／2本指視点回転＋ピンチズーム（中心周り、慣性付き）。Liquid Glassのヘッダー・ボタンは維持。GitHub kubobeem/kubobeem.com（public）にpush済み。
