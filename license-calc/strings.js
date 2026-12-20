// Cam Hub license calculator: every text, in the eleven site languages.
//
// Wording follows the 1.10 manual's "Plans and limits" chapter in each language (plan table: names, "How it is
// paid", what can be used) and the app's own wording. Prices are never written: they come from the App Store.
// A value is a string with {placeholders} or, where a number changes the words (plurals), a function of the values.
// Placeholders: {n} recorder number; {total} all cameras entered; {s} standalone cameras; {r} recorders;
// {rc} cameras on recorders; {used} cameras usable; {combo} plan names joined by `plus`.
(function (root, factory) {
  const strings = factory();
  if (typeof module === "object" && module.exports) module.exports = strings;
  else root.CamHubLicenseCalcStrings = strings;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const one = (n, singular, plural) => (n === 1 ? singular : plural);

  // ── English ──
  const enCams = (n) => `${n} ${one(n, "camera", "cameras")}`;
  const enRecs = (n) => `${n} ${one(n, "recorder", "recorders")}`;
  const en = {
    title: "License calculator",
    intro: "Enter your cameras and recorders to see which plan lets you use all of them. The calculator only counts cameras and recorders; the prices for your region are shown on the app’s plans page.",
    standalone: "Standalone cameras (not on a recorder)",
    recordersLegend: "Recorders (NVR / DVR)",
    orderHint: "List the recorders in the order they were added to the app: when the allowance is not enough, the first ones are used.",
    recorderName: "Recorder {n}",
    recorderQuestion: "How many cameras are on this recorder?",
    addRecorder: "Add recorder",
    removeRecorder: "Remove",
    removeRecorderLabel: "Remove recorder {n}",
    noRecorders: "No recorders yet.",
    startHint: "Enter how many cameras you have to see the result.",
    summary: (v) => (v.s === 0
      ? `${enCams(v.total)} in all, ${one(v.total, "on", "all on")} ${enRecs(v.r)}.`
      : `${enCams(v.total)} in all: ${v.s} standalone and ${v.rc} on ${enRecs(v.r)}.`),
    summaryNoRecorders: (v) => `${enCams(v.total)} in all, ${one(v.total, "standalone", "all standalone")}.`,
    freeTitle: "Free",
    freeAll: (v) => `Free already lets you use ${one(v.total, "your", "all")} ${enCams(v.total)}. Nothing to buy.`,
    freeSome: (v) => `Free lets you use ${v.used} of your ${enCams(v.total)} now.`,
    suggestedTitle: "Suggested",
    othersTitle: "Other combinations that also cover everything",
    coversAll: (v) => `Use all ${enCams(v.total)}`,
    uses: (v) => `Use ${v.s} standalone ${one(v.s, "camera", "cameras")}, and ${enRecs(v.r)} with ${enCams(v.rc)} on ${one(v.r, "it", "them")}.`,
    usesStandaloneOnly: (v) => `Use ${v.s} standalone ${one(v.s, "camera", "cameras")}.`,
    usesRecordersOnly: (v) => `Use ${enRecs(v.r)} with ${enCams(v.rc)} on ${one(v.r, "it", "them")}.`,
    noneTitle: "No combination covers everything",
    noneBody: (v) => `The most you can use is ${v.used} of your ${enCams(v.total)}, with ${v.combo}.`,
    footnote: "Every plan offers the same functions; plans differ only in how many cameras and recorders can be used. LiveView Mix control panels also count toward a plan, as described below.",
    plus: " + ",
    products: {
      camHome: { name: "Cam Home", billing: "Subscription (camera plans)", detail: "Use up to 8 standalone cameras" },
      camPlus: { name: "Cam Plus", billing: "Subscription (camera plans)", detail: "Use up to 16 standalone cameras" },
      camMax: { name: "Cam Max", billing: "Subscription (camera plans)", detail: "Use unlimited standalone cameras" },
      nvrStarter: { name: "NVR Starter", billing: "Subscription (NVR plans)", detail: "Use up to 2 recorders, with every camera connected to them" },
      nvrPro: { name: "NVR Pro", billing: "Subscription (NVR plans)", detail: "Use up to 4 recorders, with every camera connected to them" },
      nvrMax: { name: "NVR Max", billing: "Subscription (NVR plans)", detail: "Use unlimited recorders, with every camera connected to them" },
      home62: { name: "One-time purchase: 6 cameras and 2 recorders", billing: "Once, for good", detail: "Up to 6 cameras in total, the cameras connected to the recorders included, and up to 2 recorders" }
    }
  };

  // ── Traditional Chinese ──
  const zhHant = {
    title: "授權計算機",
    intro: "填入您的攝影機與錄影主機，看看哪個方案能讓全部攝影機都可使用。這裡只計算攝影機與錄影主機的數量；費用依地區不同，詳見 App 內的方案頁面。",
    standalone: "獨立攝影機（不經過錄影主機）",
    recordersLegend: "錄影主機（NVR／DVR）",
    orderHint: "請依加入 App 的順序列出錄影主機：額度不足時，先加入的優先使用。",
    recorderName: "錄影主機 {n}",
    recorderQuestion: "這台錄影主機接了幾支攝影機？",
    addRecorder: "新增錄影主機",
    removeRecorder: "刪除",
    removeRecorderLabel: "刪除錄影主機 {n}",
    noRecorders: "尚未加入錄影主機。",
    startHint: "填入攝影機數量後，這裡會顯示結果。",
    summary: (v) => (v.s === 0
      ? `共 ${v.total} 支攝影機，${v.total === 1 ? "在" : "都在"} ${v.r} 台錄影主機上。`
      : `共 ${v.total} 支攝影機：獨立攝影機 ${v.s} 支，${v.r} 台錄影主機上 ${v.rc} 支。`),
    summaryNoRecorders: (v) => (v.total === 1 ? "共 1 支攝影機，是獨立攝影機。" : `共 ${v.total} 支攝影機，都是獨立攝影機。`),
    freeTitle: "免費",
    freeAll: (v) => (v.total === 1 ? "免費版就能使用這 1 支攝影機，不需要購買。" : `免費版就能使用全部 ${v.total} 支攝影機，不需要購買。`),
    freeSome: "免費版目前可使用 {used} 支攝影機（共 {total} 支）。",
    suggestedTitle: "建議方案",
    othersTitle: "其他也能全部使用的組合",
    coversAll: "可使用全部 {total} 支攝影機",
    uses: "可使用獨立攝影機 {s} 支；錄影主機 {r} 台，主機上的攝影機 {rc} 支。",
    usesStandaloneOnly: "可使用獨立攝影機 {s} 支。",
    usesRecordersOnly: "可使用錄影主機 {r} 台，主機上的攝影機 {rc} 支。",
    noneTitle: "沒有任何組合能讓全部攝影機都使用",
    noneBody: "最多可使用 {used} 支攝影機（共 {total} 支），組合為 {combo}。",
    footnote: "各方案的功能相同，差別只在可使用的攝影機與錄影主機數量。LiveView Mix 的控制面板也計入方案，見下方說明。",
    plus: "＋",
    products: {
      camHome: { name: "Cam Home", billing: "訂閱（攝影機方案）", detail: "最多可使用 8 支獨立攝影機" },
      camPlus: { name: "Cam Plus", billing: "訂閱（攝影機方案）", detail: "最多可使用 16 支獨立攝影機" },
      camMax: { name: "Cam Max", billing: "訂閱（攝影機方案）", detail: "獨立攝影機不限支數" },
      nvrStarter: { name: "NVR Starter", billing: "訂閱（NVR 方案）", detail: "最多可使用 2 台錄影主機，主機上的攝影機都可使用" },
      nvrPro: { name: "NVR Pro", billing: "訂閱（NVR 方案）", detail: "最多可使用 4 台錄影主機，主機上的攝影機都可使用" },
      nvrMax: { name: "NVR Max", billing: "訂閱（NVR 方案）", detail: "錄影主機不限台數，主機上的攝影機都可使用" },
      home62: { name: "一次買斷：6 支攝影機＋2 台錄影主機", billing: "付一次，永久使用", detail: "合計可使用 6 支攝影機（含錄影主機上的），最多 2 台錄影主機" }
    }
  };

  // ── Simplified Chinese ──
  const zhHans = {
    title: "授权计算器",
    intro: "填写您的摄像头和录像机，看看哪个套餐能让所有摄像头都可使用。这里只计算摄像头和录像机的数量；价格因地区而异，详见 App 内的套餐页面。",
    standalone: "独立摄像头（不经过录像机）",
    recordersLegend: "录像机（NVR／DVR）",
    orderHint: "请按添加到 App 的顺序列出录像机：额度不足时，先添加的优先使用。",
    recorderName: "录像机 {n}",
    recorderQuestion: "这台录像机接了几个摄像头？",
    addRecorder: "添加录像机",
    removeRecorder: "删除",
    removeRecorderLabel: "删除录像机 {n}",
    noRecorders: "尚未添加录像机。",
    startHint: "填写摄像头数量后，这里会显示结果。",
    summary: (v) => (v.s === 0
      ? `共 ${v.total} 个摄像头，${v.total === 1 ? "在" : "都在"} ${v.r} 台录像机上。`
      : `共 ${v.total} 个摄像头：独立摄像头 ${v.s} 个，${v.r} 台录像机上 ${v.rc} 个。`),
    summaryNoRecorders: (v) => (v.total === 1 ? "共 1 个摄像头，是独立摄像头。" : `共 ${v.total} 个摄像头，都是独立摄像头。`),
    freeTitle: "免费",
    freeAll: (v) => (v.total === 1 ? "免费版即可使用这 1 个摄像头，无需购买。" : `免费版即可使用全部 ${v.total} 个摄像头，无需购买。`),
    freeSome: "免费版目前可使用 {used} 个摄像头（共 {total} 个）。",
    suggestedTitle: "建议套餐",
    othersTitle: "其他也能全部使用的组合",
    coversAll: "可使用全部 {total} 个摄像头",
    uses: "可使用独立摄像头 {s} 个；录像机 {r} 台，录像机上的摄像头 {rc} 个。",
    usesStandaloneOnly: "可使用独立摄像头 {s} 个。",
    usesRecordersOnly: "可使用录像机 {r} 台，录像机上的摄像头 {rc} 个。",
    noneTitle: "没有任何组合能让所有摄像头都可使用",
    noneBody: "最多可使用 {used} 个摄像头（共 {total} 个），组合为 {combo}。",
    footnote: "各套餐功能相同，区别只在可使用的摄像头和录像机数量。LiveView Mix 的控制面板也计入套餐，见下方说明。",
    plus: "＋",
    products: {
      camHome: { name: "Cam Home", billing: "订阅（摄像头套餐）", detail: "最多可使用 8 个独立摄像头" },
      camPlus: { name: "Cam Plus", billing: "订阅（摄像头套餐）", detail: "最多可使用 16 个独立摄像头" },
      camMax: { name: "Cam Max", billing: "订阅（摄像头套餐）", detail: "独立摄像头数量不限" },
      nvrStarter: { name: "NVR Starter", billing: "订阅（NVR 套餐）", detail: "最多可使用 2 台录像机，录像机上的摄像头都可使用" },
      nvrPro: { name: "NVR Pro", billing: "订阅（NVR 套餐）", detail: "最多可使用 4 台录像机，录像机上的摄像头都可使用" },
      nvrMax: { name: "NVR Max", billing: "订阅（NVR 套餐）", detail: "录像机数量不限，录像机上的摄像头都可使用" },
      home62: { name: "一次买断：6 个摄像头＋2 台录像机", billing: "付一次，永久使用", detail: "合计可使用 6 个摄像头（含录像机上的），最多 2 台录像机" }
    }
  };

  // ── Japanese ──
  const ja = {
    title: "ライセンス計算ツール",
    intro: "お使いのカメラとレコーダーを入力すると、すべてのカメラを使えるプランがわかります。ここで計算するのはカメラとレコーダーの台数だけです。価格は地域によって異なるため、アプリのプランページでご確認ください。",
    standalone: "単体カメラ（レコーダーを経由しないカメラ）",
    recordersLegend: "レコーダー（NVR／DVR）",
    orderHint: "レコーダーはアプリに追加した順に入力してください。利用枠が足りないときは、先に追加したものから使われます。",
    recorderName: "レコーダー {n}",
    recorderQuestion: "このレコーダーに接続しているカメラの台数",
    addRecorder: "レコーダーを追加",
    removeRecorder: "削除",
    removeRecorderLabel: "レコーダー {n} を削除",
    noRecorders: "レコーダーはまだありません。",
    startHint: "カメラの台数を入力すると、ここに結果が表示されます。",
    summary: (v) => (v.s === 0
      ? `カメラは合計 ${v.total} 台（${v.total === 1 ? "" : "すべて"}レコーダー ${v.r} 台に接続）。`
      : `カメラは合計 ${v.total} 台：単体カメラ ${v.s} 台、レコーダー ${v.r} 台に接続したカメラ ${v.rc} 台。`),
    summaryNoRecorders: (v) => (v.total === 1 ? "カメラは合計 1 台（単体カメラ）。" : `カメラは合計 ${v.total} 台（すべて単体カメラ）。`),
    freeTitle: "無料",
    freeAll: (v) => (v.total === 1 ? "無料のままでカメラ 1 台を使用できます。購入は不要です。" : `無料のままで ${v.total} 台のカメラをすべて使用できます。購入は不要です。`),
    freeSome: "無料では現在、{total} 台のうち {used} 台のカメラを使用できます。",
    suggestedTitle: "おすすめ",
    othersTitle: "ほかにもすべて使える組み合わせ",
    coversAll: "{total} 台のカメラをすべて使用できます",
    uses: "単体カメラ {s} 台、レコーダー {r} 台、レコーダーに接続したカメラ {rc} 台を使用できます。",
    usesStandaloneOnly: "単体カメラ {s} 台を使用できます。",
    usesRecordersOnly: "レコーダー {r} 台と、レコーダーに接続したカメラ {rc} 台を使用できます。",
    noneTitle: "すべてのカメラを使える組み合わせはありません",
    noneBody: "使用できるのは最大で {total} 台のうち {used} 台です（{combo}）。",
    footnote: "どのプランも機能は同じで、違うのは使用できるカメラとレコーダーの台数だけです。LiveView Mix のコントロールパネルもプランで数えられます（下記を参照）。",
    plus: "＋",
    products: {
      camHome: { name: "Cam Home", billing: "サブスクリプション（カメラプラン）", detail: "単体カメラを 8 台まで使用できます" },
      camPlus: { name: "Cam Plus", billing: "サブスクリプション（カメラプラン）", detail: "単体カメラを 16 台まで使用できます" },
      camMax: { name: "Cam Max", billing: "サブスクリプション（カメラプラン）", detail: "単体カメラを台数制限なく使用できます" },
      nvrStarter: { name: "NVR Starter", billing: "サブスクリプション（NVR プラン）", detail: "レコーダーを 2 台まで使用できます。接続しているカメラはすべて使えます" },
      nvrPro: { name: "NVR Pro", billing: "サブスクリプション（NVR プラン）", detail: "レコーダーを 4 台まで使用できます。接続しているカメラはすべて使えます" },
      nvrMax: { name: "NVR Max", billing: "サブスクリプション（NVR プラン）", detail: "レコーダーを台数制限なく使用できます。接続しているカメラはすべて使えます" },
      home62: { name: "買い切り：カメラ 6 台とレコーダー 2 台", billing: "1 回のみ、永続", detail: "レコーダーに接続したカメラを含めて合計 6 台のカメラと、レコーダー 2 台まで" }
    }
  };

  // ── Korean ──
  const ko = {
    title: "라이선스 계산기",
    intro: "카메라와 녹화기를 입력하면 모든 카메라를 사용할 수 있는 요금제를 알려 드립니다. 이 계산기는 카메라와 녹화기 수만 계산합니다. 가격은 지역마다 다르므로 앱의 요금제 페이지에서 확인하세요.",
    standalone: "독립형 카메라(녹화기를 거치지 않는 카메라)",
    recordersLegend: "녹화기(NVR/DVR)",
    orderHint: "녹화기는 앱에 추가한 순서대로 입력하세요. 한도가 부족하면 먼저 추가한 녹화기부터 사용됩니다.",
    recorderName: "녹화기 {n}",
    recorderQuestion: "이 녹화기에 연결된 카메라 수",
    addRecorder: "녹화기 추가",
    removeRecorder: "삭제",
    removeRecorderLabel: "녹화기 {n} 삭제",
    noRecorders: "아직 녹화기가 없습니다.",
    startHint: "카메라 수를 입력하면 여기에 결과가 표시됩니다.",
    summary: (v) => (v.s === 0
      ? `카메라 총 ${v.total}대(${v.total === 1 ? "" : "모두 "}녹화기 ${v.r}대에 연결).`
      : `카메라 총 ${v.total}대: 독립형 카메라 ${v.s}대, 녹화기 ${v.r}대에 연결된 카메라 ${v.rc}대.`),
    summaryNoRecorders: (v) => (v.total === 1 ? "카메라 총 1대(독립형 카메라)." : `카메라 총 ${v.total}대(모두 독립형 카메라).`),
    freeTitle: "무료",
    freeAll: (v) => (v.total === 1 ? "무료로도 카메라 1대를 사용할 수 있습니다. 구매할 필요가 없습니다." : `무료로도 카메라 ${v.total}대를 모두 사용할 수 있습니다. 구매할 필요가 없습니다.`),
    freeSome: "무료로는 현재 카메라 {total}대 중 {used}대를 사용할 수 있습니다.",
    suggestedTitle: "추천",
    othersTitle: "모두 사용할 수 있는 다른 조합",
    coversAll: "카메라 {total}대를 모두 사용할 수 있습니다",
    uses: "독립형 카메라 {s}대, 녹화기 {r}대와 연결된 카메라 {rc}대를 사용할 수 있습니다.",
    usesStandaloneOnly: "독립형 카메라 {s}대를 사용할 수 있습니다.",
    usesRecordersOnly: "녹화기 {r}대와 연결된 카메라 {rc}대를 사용할 수 있습니다.",
    noneTitle: "모든 카메라를 사용할 수 있는 조합이 없습니다",
    noneBody: "카메라 {total}대 중 최대 {used}대를 사용할 수 있습니다({combo}).",
    footnote: "모든 요금제의 기능은 같으며, 사용할 수 있는 카메라와 녹화기 수만 다릅니다. LiveView Mix의 제어 패널도 요금제 한도에 포함됩니다(아래 참조).",
    plus: " + ",
    products: {
      camHome: { name: "Cam Home", billing: "구독(카메라 요금제)", detail: "독립형 카메라를 8대까지 사용할 수 있습니다" },
      camPlus: { name: "Cam Plus", billing: "구독(카메라 요금제)", detail: "독립형 카메라를 16대까지 사용할 수 있습니다" },
      camMax: { name: "Cam Max", billing: "구독(카메라 요금제)", detail: "독립형 카메라를 대수 제한 없이 사용할 수 있습니다" },
      nvrStarter: { name: "NVR Starter", billing: "구독(NVR 요금제)", detail: "녹화기를 2대까지 사용할 수 있습니다, 연결된 모든 카메라 포함" },
      nvrPro: { name: "NVR Pro", billing: "구독(NVR 요금제)", detail: "녹화기를 4대까지 사용할 수 있습니다, 연결된 모든 카메라 포함" },
      nvrMax: { name: "NVR Max", billing: "구독(NVR 요금제)", detail: "녹화기를 대수 제한 없이 사용할 수 있습니다, 연결된 모든 카메라 포함" },
      home62: { name: "한 번 구매: 카메라 6대와 녹화기 2대", billing: "한 번, 영구", detail: "녹화기에 연결된 카메라를 포함해 합계 최대 6대의 카메라와 최대 2대의 녹화기" }
    }
  };

  // ── German ──
  const deCams = (n) => `${n} ${one(n, "Kamera", "Kameras")}`;
  const deRecsDative = (n) => `${n} ${one(n, "Recorder", "Recordern")}`;
  const de = {
    title: "Lizenzrechner",
    intro: "Geben Sie Ihre Kameras und Recorder ein, um zu sehen, mit welchem Abo Sie alle nutzen können. Der Rechner zählt nur Kameras und Recorder; die Preise für Ihre Region zeigt die Abo-Seite der App.",
    standalone: "Eigenständige Kameras (nicht an einem Recorder)",
    recordersLegend: "Recorder (NVR / DVR)",
    orderHint: "Geben Sie die Recorder in der Reihenfolge ein, in der sie der App hinzugefügt wurden: Reicht das Kontingent nicht, werden die ersten verwendet.",
    recorderName: "Recorder {n}",
    recorderQuestion: "Wie viele Kameras sind an diesem Recorder angeschlossen?",
    addRecorder: "Recorder hinzufügen",
    removeRecorder: "Entfernen",
    removeRecorderLabel: "Recorder {n} entfernen",
    noRecorders: "Noch keine Recorder.",
    startHint: "Geben Sie die Anzahl Ihrer Kameras ein, um das Ergebnis zu sehen.",
    summary: (v) => (v.s === 0
      ? `${deCams(v.total)} insgesamt, ${one(v.total, "an", "alle an")} ${deRecsDative(v.r)}.`
      : `${deCams(v.total)} insgesamt: ${v.s} eigenständig und ${v.rc} an ${deRecsDative(v.r)}.`),
    summaryNoRecorders: (v) => `${deCams(v.total)} insgesamt, ${one(v.total, "eigenständig", "alle eigenständig")}.`,
    freeTitle: "Kostenlos",
    freeAll: (v) => `Schon kostenlos können Sie ${one(v.total, "Ihre Kamera", `alle ${v.total} Kameras`)} nutzen. Kein Kauf nötig.`,
    freeSome: (v) => `Kostenlos können Sie derzeit ${v.used} von ${deCams(v.total)} nutzen.`,
    suggestedTitle: "Empfehlung",
    othersTitle: "Weitere Kombinationen, mit denen alles nutzbar ist",
    coversAll: (v) => (v.total === 1 ? "Ihre Kamera nutzbar" : `Alle ${v.total} Kameras nutzbar`),
    uses: (v) => `Nutzbar: ${v.s} ${one(v.s, "eigenständige Kamera", "eigenständige Kameras")} sowie ${v.r} Recorder mit ${deCams(v.rc)}.`,
    usesStandaloneOnly: (v) => `Nutzbar: ${v.s} ${one(v.s, "eigenständige Kamera", "eigenständige Kameras")}.`,
    usesRecordersOnly: (v) => `Nutzbar: ${v.r} Recorder mit ${deCams(v.rc)}.`,
    noneTitle: "Keine Kombination deckt alles ab",
    noneBody: (v) => `Höchstens ${v.used} von ${deCams(v.total)} sind nutzbar, mit ${v.combo}.`,
    footnote: "Jedes Abo bietet dieselben Funktionen; die Abos unterscheiden sich nur darin, wie viele Kameras und Recorder verwendet werden können. Bedienfelder von LiveView Mix zählen ebenfalls zu einem Abo, wie unten beschrieben.",
    plus: " + ",
    products: {
      camHome: { name: "Cam Home", billing: "Abo (Kamera-Abos)", detail: "Bis zu 8 eigenständige Kameras nutzen" },
      camPlus: { name: "Cam Plus", billing: "Abo (Kamera-Abos)", detail: "Bis zu 16 eigenständige Kameras nutzen" },
      camMax: { name: "Cam Max", billing: "Abo (Kamera-Abos)", detail: "Eigenständige Kameras ohne Limit nutzen" },
      nvrStarter: { name: "NVR Starter", billing: "Abo (NVR-Abos)", detail: "Bis zu 2 Recorder nutzen, mit allen daran angeschlossenen Kameras" },
      nvrPro: { name: "NVR Pro", billing: "Abo (NVR-Abos)", detail: "Bis zu 4 Recorder nutzen, mit allen daran angeschlossenen Kameras" },
      nvrMax: { name: "NVR Max", billing: "Abo (NVR-Abos)", detail: "Unbegrenzt viele Recorder nutzen, mit allen daran angeschlossenen Kameras" },
      home62: { name: "Einmalkauf: 6 Kameras und 2 Recorder", billing: "Einmal, dauerhaft", detail: "Bis zu 6 Kameras insgesamt, einschließlich der an die Recorder angeschlossenen, und bis zu 2 Recorder" }
    }
  };

  // ── French ──
  const frMany = (n) => n > 1; // French: 0 and 1 take the singular
  const frCams = (n) => `${n} caméra${frMany(n) ? "s" : ""}`;
  const frRecs = (n) => `${n} enregistreur${frMany(n) ? "s" : ""}`;
  const fr = {
    title: "Calculateur de licence",
    intro: "Indiquez vos caméras et vos enregistreurs pour voir quelle formule vous permet de tous les utiliser. Le calculateur ne compte que les caméras et les enregistreurs ; les prix de votre région figurent sur la page des formules de l’app.",
    standalone: "Caméras autonomes (non raccordées à un enregistreur)",
    recordersLegend: "Enregistreurs (NVR / DVR)",
    orderHint: "Indiquez les enregistreurs dans l’ordre où ils ont été ajoutés à l’app : si le quota ne suffit pas, les premiers sont utilisés.",
    recorderName: "Enregistreur {n}",
    recorderQuestion: "Combien de caméras sont raccordées à cet enregistreur ?",
    addRecorder: "Ajouter un enregistreur",
    removeRecorder: "Retirer",
    removeRecorderLabel: "Retirer l’enregistreur {n}",
    noRecorders: "Aucun enregistreur pour l’instant.",
    startHint: "Indiquez le nombre de vos caméras pour voir le résultat.",
    summary: (v) => (v.s === 0
      ? `${frCams(v.total)} au total, ${frMany(v.total) ? "toutes sur" : "raccordée à"} ${frRecs(v.r)}.`
      : `${frCams(v.total)} au total : ${v.s} autonome${frMany(v.s) ? "s" : ""} et ${v.rc} sur ${frRecs(v.r)}.`),
    summaryNoRecorders: (v) => `${frCams(v.total)} au total, ${frMany(v.total) ? "toutes autonomes" : "autonome"}.`,
    freeTitle: "Gratuit",
    freeAll: (v) => `Avec Gratuit, vous pouvez déjà utiliser ${frMany(v.total) ? `vos ${v.total} caméras` : "votre caméra"}. Rien à acheter.`,
    freeSome: (v) => `Avec Gratuit, vous pouvez pour l’instant utiliser ${v.used} caméra${frMany(v.used) ? "s" : ""} sur ${v.total}.`,
    suggestedTitle: "Suggestion",
    othersTitle: "Autres combinaisons qui couvrent aussi tout",
    coversAll: (v) => (frMany(v.total) ? `Vos ${v.total} caméras sont utilisables` : "Votre caméra est utilisable"),
    uses: (v) => `Utilisables : ${frCams(v.s)} autonome${frMany(v.s) ? "s" : ""} et ${frRecs(v.r)} avec ${frCams(v.rc)} raccordée${frMany(v.rc) ? "s" : ""}.`,
    usesStandaloneOnly: (v) => `Utilisables : ${frCams(v.s)} autonome${frMany(v.s) ? "s" : ""}.`,
    usesRecordersOnly: (v) => `Utilisables : ${frRecs(v.r)} avec ${frCams(v.rc)} raccordée${frMany(v.rc) ? "s" : ""}.`,
    noneTitle: "Aucune combinaison ne couvre tout",
    noneBody: (v) => `Au maximum ${v.used} caméra${frMany(v.used) ? "s" : ""} sur ${v.total} utilisable${frMany(v.used) ? "s" : ""}, avec ${v.combo}.`,
    footnote: "Chaque formule offre les mêmes fonctions ; les formules ne diffèrent que par le nombre de caméras et d’enregistreurs utilisables. Les panneaux de commande de LiveView Mix comptent aussi dans une formule, comme expliqué ci-dessous.",
    plus: " + ",
    products: {
      camHome: { name: "Cam Home", billing: "Abonnement (formules caméra)", detail: "Utilisez jusqu’à 8 caméras autonomes" },
      camPlus: { name: "Cam Plus", billing: "Abonnement (formules caméra)", detail: "Utilisez jusqu’à 16 caméras autonomes" },
      camMax: { name: "Cam Max", billing: "Abonnement (formules caméra)", detail: "Utilisez des caméras autonomes sans limite" },
      nvrStarter: { name: "NVR Starter", billing: "Abonnement (formules NVR)", detail: "Utilisez jusqu’à 2 enregistreurs, avec toutes les caméras qui y sont raccordées" },
      nvrPro: { name: "NVR Pro", billing: "Abonnement (formules NVR)", detail: "Utilisez jusqu’à 4 enregistreurs, avec toutes les caméras qui y sont raccordées" },
      nvrMax: { name: "NVR Max", billing: "Abonnement (formules NVR)", detail: "Utilisez un nombre illimité d’enregistreurs, avec toutes les caméras qui y sont raccordées" },
      home62: { name: "Achat unique : 6 caméras et 2 enregistreurs", billing: "Une seule fois, définitivement", detail: "Jusqu’à 6 caméras au total, y compris les caméras raccordées aux enregistreurs, et jusqu’à 2 enregistreurs" }
    }
  };

  // ── Spanish (Spain) and Spanish (Mexico) ──
  const esCams = (n) => `${n} ${one(n, "cámara", "cámaras")}`;
  const esRecs = (n) => `${n} ${one(n, "grabador", "grabadores")}`;
  const es = {
    title: "Calculadora de licencias",
    intro: "Indica tus cámaras y grabadores para ver qué plan te permite usarlos todos. La calculadora solo cuenta cámaras y grabadores; los precios de tu región aparecen en la página de planes de la app.",
    standalone: "Cámaras independientes (no conectadas a un grabador)",
    recordersLegend: "Grabadores (NVR / DVR)",
    orderHint: "Indica los grabadores en el orden en que se añadieron a la app: si el cupo no alcanza, se usan los primeros.",
    recorderName: "Grabador {n}",
    recorderQuestion: "¿Cuántas cámaras tiene conectadas este grabador?",
    addRecorder: "Añadir grabador",
    removeRecorder: "Eliminar",
    removeRecorderLabel: "Eliminar grabador {n}",
    noRecorders: "Aún no hay grabadores.",
    startHint: "Indica cuántas cámaras tienes para ver el resultado.",
    summary: (v) => (v.s === 0
      ? `${esCams(v.total)} en total, ${one(v.total, "conectada a", "todas en")} ${esRecs(v.r)}.`
      : `${esCams(v.total)} en total: ${v.s} ${one(v.s, "independiente", "independientes")} y ${v.rc} en ${esRecs(v.r)}.`),
    summaryNoRecorders: (v) => `${esCams(v.total)} en total, ${one(v.total, "independiente", "todas independientes")}.`,
    freeTitle: "Gratis",
    freeAll: (v) => `Con Gratis ya puedes usar ${one(v.total, "tu cámara", `tus ${v.total} cámaras`)}. No necesitas comprar nada.`,
    freeSome: (v) => `Con Gratis ahora puedes usar ${v.used} de tus ${esCams(v.total)}.`,
    suggestedTitle: "Recomendación",
    othersTitle: "Otras combinaciones que también lo cubren todo",
    coversAll: (v) => `Puedes usar tus ${esCams(v.total)}`,
    uses: (v) => `Puedes usar ${esCams(v.s)} ${one(v.s, "independiente", "independientes")} y ${esRecs(v.r)} con ${esCams(v.rc)} ${one(v.rc, "conectada", "conectadas")}.`,
    usesStandaloneOnly: (v) => `Puedes usar ${esCams(v.s)} ${one(v.s, "independiente", "independientes")}.`,
    usesRecordersOnly: (v) => `Puedes usar ${esRecs(v.r)} con ${esCams(v.rc)} ${one(v.rc, "conectada", "conectadas")}.`,
    noneTitle: "Ninguna combinación lo cubre todo",
    noneBody: (v) => `Como máximo puedes usar ${v.used} de tus ${esCams(v.total)}, con ${v.combo}.`,
    footnote: "Todos los planes ofrecen las mismas funciones; solo se diferencian en cuántas cámaras y grabadores se pueden usar. Los paneles de control de LiveView Mix también cuentan para un plan, como se explica más abajo.",
    plus: " + ",
    products: {
      camHome: { name: "Cam Home", billing: "Suscripción (planes de cámaras)", detail: "Usa hasta 8 cámaras independientes" },
      camPlus: { name: "Cam Plus", billing: "Suscripción (planes de cámaras)", detail: "Usa hasta 16 cámaras independientes" },
      camMax: { name: "Cam Max", billing: "Suscripción (planes de cámaras)", detail: "Usa cámaras independientes sin límite" },
      nvrStarter: { name: "NVR Starter", billing: "Suscripción (planes NVR)", detail: "Usa hasta 2 grabadores, con todas las cámaras conectadas a ellos" },
      nvrPro: { name: "NVR Pro", billing: "Suscripción (planes NVR)", detail: "Usa hasta 4 grabadores, con todas las cámaras conectadas a ellos" },
      nvrMax: { name: "NVR Max", billing: "Suscripción (planes NVR)", detail: "Usa grabadores sin límite, con todas las cámaras conectadas a ellos" },
      home62: { name: "Compra única: 6 cámaras y 2 grabadores", billing: "Una vez, para siempre", detail: "Hasta 6 cámaras en total, incluidas las conectadas a los grabadores, y hasta 2 grabadores" }
    }
  };
  const esMX = {
    ...es,
    orderHint: "Indica los grabadores en el orden en que se agregaron a la app: si el cupo no alcanza, se usan los primeros.",
    addRecorder: "Agregar grabador",
    noRecorders: "Todavía no hay grabadores."
  };

  // ── Arabic ── (numbers stand after a colon or in brackets, so no plural form has to follow them)
  const ar = {
    title: "حاسبة الترخيص",
    intro: "أدخل كاميراتك ومسجّلاتك لمعرفة الخطة التي تتيح لك استخدامها كلها. تحسب الحاسبة عدد الكاميرات والمسجّلات فقط؛ وتظهر الأسعار الخاصة بمنطقتك في صفحة الخطط في التطبيق.",
    standalone: "الكاميرات المستقلة (غير المتصلة بمسجّل)",
    recordersLegend: "المسجّلات (NVR / DVR)",
    orderHint: "أدخل المسجّلات بالترتيب الذي أُضيفت به إلى التطبيق: إذا لم تكفِ الحصة، تُستخدم الأولى منها.",
    recorderName: "المسجّل {n}",
    recorderQuestion: "كم كاميرا متصلة بهذا المسجّل؟",
    addRecorder: "إضافة مسجّل",
    removeRecorder: "إزالة",
    removeRecorderLabel: "إزالة المسجّل {n}",
    noRecorders: "لا توجد مسجّلات بعد.",
    startHint: "أدخل عدد كاميراتك لعرض النتيجة.",
    summary: (v) => (v.s === 0
      ? (v.total === 1 ? "إجمالي الكاميرات: 1، وهي متصلة بمسجّل." : `إجمالي الكاميرات: ${v.total}، وكلها متصلة بالمسجّلات (عدد المسجّلات: ${v.r}).`)
      : `إجمالي الكاميرات: ${v.total}. المستقلة: ${v.s}، والمتصلة بالمسجّلات: ${v.rc} (عدد المسجّلات: ${v.r}).`),
    summaryNoRecorders: (v) => (v.total === 1 ? "إجمالي الكاميرات: 1، وهي مستقلة." : `إجمالي الكاميرات: ${v.total}، وكلها مستقلة.`),
    freeTitle: "مجاني",
    freeAll: (v) => (v.total === 1 ? "تتيح لك الخطة المجانية استخدام كاميرتك (1). لا حاجة إلى الشراء." : `تتيح لك الخطة المجانية استخدام كل كاميراتك (${v.total}). لا حاجة إلى الشراء.`),
    freeSome: "الكاميرات التي يمكنك استخدامها مجانًا الآن: {used} من {total}.",
    suggestedTitle: "الخيار المقترح",
    othersTitle: "مجموعات أخرى تغطي كل شيء أيضًا",
    coversAll: "يمكنك استخدام كل الكاميرات ({total})",
    uses: "يمكن استخدام الكاميرات المستقلة: {s}، والمسجّلات: {r} مع الكاميرات المتصلة بها: {rc}.",
    usesStandaloneOnly: "يمكن استخدام الكاميرات المستقلة: {s}.",
    usesRecordersOnly: "يمكن استخدام المسجّلات: {r} مع الكاميرات المتصلة بها: {rc}.",
    noneTitle: "لا توجد مجموعة تغطي كل شيء",
    noneBody: "أقصى عدد من الكاميرات يمكن استخدامه: {used} من {total}، باستخدام {combo}.",
    footnote: "كل الخطط تقدّم الوظائف نفسها، ولا تختلف إلا في عدد الكاميرات والمسجّلات التي يمكن استخدامها. لوحات التحكم في LiveView Mix تُحتسب أيضًا ضمن الخطة، كما هو موضّح أدناه.",
    plus: " + ",
    products: {
      camHome: { name: "Cam Home", billing: "اشتراك (خطط الكاميرات)", detail: "استخدم حتى 8 كاميرات مستقلة" },
      camPlus: { name: "Cam Plus", billing: "اشتراك (خطط الكاميرات)", detail: "استخدم حتى 16 كاميرا مستقلة" },
      camMax: { name: "Cam Max", billing: "اشتراك (خطط الكاميرات)", detail: "استخدم عددًا غير محدود من الكاميرات المستقلة" },
      nvrStarter: { name: "NVR Starter", billing: "اشتراك (خطط NVR)", detail: "استخدم حتى مسجّلَين، مع كل الكاميرات المتصلة بها" },
      nvrPro: { name: "NVR Pro", billing: "اشتراك (خطط NVR)", detail: "استخدم حتى 4 مسجّلات، مع كل الكاميرات المتصلة بها" },
      nvrMax: { name: "NVR Max", billing: "اشتراك (خطط NVR)", detail: "استخدم عددًا غير محدود من المسجّلات، مع كل الكاميرات المتصلة بها" },
      home62: { name: "شراء لمرة واحدة: 6 كاميرات ومسجّلان", billing: "مرة واحدة، دائمًا", detail: "حتى 6 كاميرات إجمالًا، بما فيها الكاميرات المتصلة بالمسجّلات، وحتى مسجّلين" }
    }
  };

  // ── Slovenian ── (numbers after a colon or in brackets: no dual or plural form has to follow them)
  const sl = {
    title: "Kalkulator licenc",
    intro: "Vnesite svoje kamere in snemalnike ter preverite, s katerim paketom lahko uporabljate vse. Kalkulator šteje samo kamere in snemalnike; cene za vašo regijo so na strani s paketi v aplikaciji.",
    standalone: "Samostojne kamere (niso na snemalniku)",
    recordersLegend: "Snemalniki (NVR / DVR)",
    orderHint: "Snemalnike vnesite v vrstnem redu, v katerem so bili dodani v aplikacijo: če kvota ne zadošča, se uporabijo prvi.",
    recorderName: "Snemalnik {n}",
    recorderQuestion: "Koliko kamer je priključenih na ta snemalnik?",
    addRecorder: "Dodaj snemalnik",
    removeRecorder: "Odstrani",
    removeRecorderLabel: "Odstrani snemalnik {n}",
    noRecorders: "Snemalnikov še ni.",
    startHint: "Vnesite število kamer, da vidite rezultat.",
    summary: (v) => (v.s === 0
      ? (v.total === 1 ? "Kamere skupaj: 1 (na snemalniku)." : `Kamere skupaj: ${v.total}, vse na snemalnikih (snemalniki: ${v.r}).`)
      : `Kamere skupaj: ${v.total}. Samostojne: ${v.s}; na snemalnikih: ${v.rc} (snemalniki: ${v.r}).`),
    summaryNoRecorders: (v) => (v.total === 1 ? "Kamere skupaj: 1 (samostojna)." : `Kamere skupaj: ${v.total}, vse so samostojne.`),
    freeTitle: "Brezplačno",
    freeAll: (v) => (v.total === 1 ? "Že brezplačno lahko uporabljate svojo kamero (1). Nakup ni potreben." : `Že brezplačno lahko uporabljate vse kamere (${v.total}). Nakup ni potreben.`),
    freeSome: "Kamere, ki jih lahko zdaj uporabljate brezplačno: {used} od {total}.",
    suggestedTitle: "Predlog",
    othersTitle: "Druge kombinacije, ki prav tako pokrijejo vse",
    coversAll: "Uporabljate lahko vse kamere ({total})",
    uses: "Uporabljate lahko samostojne kamere: {s}; snemalnike: {r}, s priključenimi kamerami: {rc}.",
    usesStandaloneOnly: "Uporabljate lahko samostojne kamere: {s}.",
    usesRecordersOnly: "Uporabljate lahko snemalnike: {r}, s priključenimi kamerami: {rc}.",
    noneTitle: "Nobena kombinacija ne pokrije vsega",
    noneBody: "Največ kamer, ki jih lahko uporabljate: {used} od {total}, s kombinacijo {combo}.",
    footnote: "Vsi paketi ponujajo iste funkcije; razlikujejo se le po tem, koliko kamer in snemalnikov lahko uporabljate. Tudi nadzorne plošče LiveView Mix se štejejo v paket, kot je opisano spodaj.",
    plus: " + ",
    products: {
      camHome: { name: "Cam Home", billing: "Naročnina (paketi kamer)", detail: "Uporabljate lahko do 8 samostojnih kamer" },
      camPlus: { name: "Cam Plus", billing: "Naročnina (paketi kamer)", detail: "Uporabljate lahko do 16 samostojnih kamer" },
      camMax: { name: "Cam Max", billing: "Naročnina (paketi kamer)", detail: "Uporabljate lahko neomejeno število samostojnih kamer" },
      nvrStarter: { name: "NVR Starter", billing: "Naročnina (paketi NVR)", detail: "Uporabljate lahko do dveh snemalnikov, z vsemi nanje priključenimi kamerami" },
      nvrPro: { name: "NVR Pro", billing: "Naročnina (paketi NVR)", detail: "Uporabljate lahko do štirih snemalnikov, z vsemi nanje priključenimi kamerami" },
      nvrMax: { name: "NVR Max", billing: "Naročnina (paketi NVR)", detail: "Uporabljate lahko neomejeno število snemalnikov, z vsemi nanje priključenimi kamerami" },
      home62: { name: "Enkratni nakup: 6 kamer in 2 snemalnika", billing: "Enkrat, za vedno", detail: "Skupaj do 6 kamer, vključno s kamerami, priključenimi na snemalnike, in največ 2 snemalnika" }
    }
  };

  return { en, "zh-Hant": zhHant, "zh-Hans": zhHans, ja, ko, de, fr, es, "es-MX": esMX, ar, sl };
});
