(() => {
"use strict";
const tabs=[["overview","概要"],["lines","路線"],["stations","駅"],["timetable","時刻表"],["operations","運行情報"],["trains","列車"]];
const nambuStations=["川崎","尻手","矢向","鹿島田","平間","向河原","武蔵小杉","武蔵中原","武蔵新城","武蔵溝ノ口","津田山","久地","宿河原","登戸","中野島","稲田堤","矢野口","稲城長沼","南多摩","府中本町","分倍河原","西府","谷保","矢川","西国立","立川"];
let active="overview",large=false;
const panel=(title,desc,body)=>`<section class="train-panel"><div class="train-panel-head"><div><p class="eyebrow">鉄道情報 / ${title}</p><h2>${title}</h2><p>${desc}</p></div><span class="train-status">データ未接続</span></div>${body}</section>`;
const pending=(kind)=>`<div class="train-empty"><span class="train-empty-mark">—</span><strong>${kind}の情報はまだ取得できません</strong><p>情報提供元との接続後、確認できた内容を表示します。<br>現在、実際の運行・駅・時刻表データは未接続です。</p><span class="train-mono">情報源：未設定　／　状態：確認できません</span></div>`;
function overview(){return `
<div class="train-hero"><div><p class="eyebrow">TRANSITBOARD / 鉄道ネットワーク</p><h1>鉄道<span>情報</span></h1><p>鉄道の情報を、ひとつの画面に。</p><div class="train-hero-meta"><span>鉄道情報センター</span><span>日本 / データ接続準備中</span></div></div><div class="train-hero-side"><span class="train-big-symbol">↗</span><strong>鉄道<br>ネットワーク</strong><small>路線・駅・列車</small></div></div>
<div class="train-metric-grid"><article><span>登録路線数</span><strong>—</strong><small>路線データ未接続</small></article><article><span>登録駅数</span><strong>—</strong><small>駅データ未接続</small></article><article><span>運行中の列車</span><strong>—</strong><small>列車データ未接続</small></article><article><span>全体の運行状態</span><strong class="unknown">確認できません</strong><small>平常運転とは判定していません</small></article></div>
${panel("運行状況","事業者・路線ごとの運行状態と更新時刻を表示します。",pending("運行状況"))}
<div class="train-two-col">${panel("路線を探す","路線名・事業者名から探します。",'<button class="train-action" data-train-tab="lines">路線一覧へ ↗</button>')}${panel("駅を探す","駅名・読み・路線から探します。",'<button class="train-action" data-train-tab="stations">駅検索へ ↗</button>')}</div>
${panel("発車案内","駅を選択すると方面別の発車情報を表示します。",'<button class="train-action" data-train-tab="timetable">時刻表・発車案内へ ↗</button>')}
<div class="train-disclaimer"><strong>情報の取り扱い</strong><p>運行情報・時刻・列車位置は未接続です。情報がない状態を「平常運転」と表示することはありません。接続後は情報提供元、対象範囲、最終更新時刻を併記します。</p></div>`;}
function lines(){return panel("路線一覧","鉄道事業者・路線名・路線記号・運行エリアで探します。",'<div class="train-filter"><label>路線名・事業者名<input type="search" placeholder="路線名・事業者名" disabled></label><label>地域<select disabled><option>すべての地域</option></select></label><label>運行状態<select disabled><option>すべて</option><option>平常</option><option>遅延</option><option>運転見合わせ</option><option>運休</option></select></label></div>'+pending("路線一覧"))+'<p class="train-footnote">掲載範囲は採用データの収録状況と利用条件を確認してから確定します。</p>';}
function stations(){return panel("駅検索","駅名・よみがな・路線名・駅コードで検索します。",'<div class="train-searchbox"><label for="train-station-query">駅名・読み・駅コード</label><div><input id="train-station-query" type="search" placeholder="駅名などを入力" disabled><button disabled>検索</button></div></div>'+pending("駅・駅構内情報"))+'<div class="train-info-grid"><article><b>駅の基本情報</b><p>駅名・読み・駅コード・所在地</p></article><article><b>乗り入れ路線</b><p>路線・方面・隣接駅</p></article><article><b>駅の設備</b><p>バリアフリー等、公開情報</p></article></div>';}
function timetable(){
const stationOptions=nambuStations.map((station,index)=>"<option value=\"" + station + "\"" + (index===0?" selected":"") + ">" + station + "</option>").join("");
return panel("JR南武線｜時刻表","今回は南武線本線のみ。南武支線・リアルタイム運行情報は対象外です。",
'<div class="nambu-scope"><span class="nambu-scope-mark">JR EAST / JN</span><div><strong>JR南武線</strong><p>川崎 — 立川 ／ 全26駅</p></div><span class="train-status">静的時刻表</span></div>'+'<section class="pdf-import-panel"><div class="pdf-import-head"><div><p class="eyebrow">LOCAL PDF IMPORT</p><h3>PDF時刻表を読み込む</h3><p>文字情報を含むPDFに対応。ファイルは端末内で解析し、サーバーへアップロードしません。</p></div><span class="train-status">端末内処理</span></div><label class="pdf-file-label" for="timetable-pdf">時刻表PDFを選択<input id="timetable-pdf" type="file" accept="application/pdf,.pdf"></label><div class="nambu-selector-grid pdf-meta-grid"><label>駅<select id="pdf-station">'+stationOptions+'</select></label><label>方面<select id="pdf-direction"><option value="toward-tachikawa">立川方面</option><option value="toward-kawasaki">川崎方面</option></select></label><label>時刻表区分<select id="pdf-calendar"><option value="auto">今日に合わせて自動選択</option><option value="weekday">平日</option><option value="weekend">土曜・休日</option><option value="special">特別ダイヤ</option></select></label></div><div class="pdf-import-status" id="pdf-import-status" aria-live="polite">PDF未選択。ファイルを選択すると文字情報を解析します。</div><div id="pdf-import-preview"></div><p class="train-footnote">解析結果は必ず原本と照合してください。PDF内の表の列構造や行先を誤認する場合があります。祝日・特別ダイヤは自動判定を保証しません。</p></section>'+
'<div class="nambu-selector-grid"><label>駅を選択<select id="nambu-station">'+stationOptions+'</select></label>'+
'<label>方面<select id="nambu-direction"><option value="toward-tachikawa">立川方面</option><option value="toward-kawasaki">川崎方面</option></select></label>'+
'<label>運転日<select id="nambu-calendar"><option value="weekday">平日</option><option value="weekend">土曜・休日</option></select></label></div>'+
'<div class="nambu-selection" id="nambu-selection" aria-live="polite"><span class="eyebrow">SELECTED TIMETABLE</span><strong>川崎駅 ／ 立川方面 ／ 平日</strong><p>選択条件を確認できます。時刻データは利用条件確認後に接続します。</p></div>'+
'<div class="nambu-data-state" id="nambu-timetable-results" aria-live="polite"><div class="train-empty"><span class="train-empty-mark">—</span><strong>ローカル時刻表データを確認しています</strong><p>外部APIには接続せず、リポジトリ内の時刻表ファイルだけを読み込みます。</p><span class="train-mono">SOURCE: LOCAL JSON / REALTIME: OFF</span></div></div>'+
'<div class="nambu-source-row"><div><span class="eyebrow">OFFICIAL REFERENCE</span><strong>JR東日本 公式時刻表</strong><p>最新の時刻はJR東日本の公式ページで確認してください。</p></div><a class="train-action nambu-source-link" href="https://timetables.jreast.co.jp/" target="_blank" rel="noopener noreferrer">公式時刻表を開く ↗</a></div>'+
'<section class="operator-expansion"><div class="operator-expansion-head"><span class="eyebrow">TOKYU RAILWAYS / DT</span><h3>東急田園都市線</h3><p>渋谷〜中央林間 ／ 27駅</p></div><div class="operator-station-list">'+["渋谷","池尻大橋","三軒茶屋","駒沢大学","桜新町","用賀","二子玉川","二子新地","高津","溝の口","梶が谷","宮崎台","宮前平","鷺沼","たまプラーザ","あざみ野","江田","市が尾","藤が丘","青葉台","田奈","長津田","つくし野","すずかけ台","南町田グランベリーパーク","つきみ野","中央林間"].map((s,i)=>"<span>"+String(i+1).padStart(2,"0")+" "+s+"</span>").join("")+'</div><div class="nambu-source-row"><div><strong>東急電鉄 公式時刻表</strong><p>田園都市線の駅別・方面別時刻表を確認できます。</p></div><a class="train-action nambu-source-link" href="https://www.tokyu.co.jp/railway/timetable/" target="_blank" rel="noopener noreferrer">公式時刻表を開く ↗</a></div><p class="train-footnote">東急電鉄の駅時刻表データはODPT上でチャレンジ2026限定ライセンスとして掲載。公開サイトへの複製・再配布の可否が確認できるまで、TransitBoard内には時刻を転載しません。</p></section>')+
'<p class="train-footnote">表示予定：発車時刻・行先・列車種別・平日／土休日。時刻表の改正日、情報提供元、データ取得日を表示し、古いデータは明確に警告します。リアルタイム情報とは混在させません。</p>';
}
function operations(){return panel("運行情報","遅延・運転見合わせ・運休・平常など、事業者発表に基づく情報です。",'<div class="train-status-legend"><span>● 平常</span><span>● 遅延</span><span>● 運転見合わせ</span><span>● 運休</span><span>● 情報不明</span></div>'+pending("運行情報"))+'<p class="train-footnote">情報不明は「平常」を意味しません。対象路線、発表時刻、取得時刻、情報提供元を区別します。</p>';}
function trains(){return panel("列車情報","列車番号・列車種別・行先・現在位置・到着予測を確認します。",'<div class="train-filter"><label>列車番号・列車名<input placeholder="列車名または番号" disabled></label><label>路線<select disabled><option>路線を選択</option></select></label><label>運行状態<select disabled><option>すべて</option></select></label></div>'+pending("列車・位置情報"))+'<p class="train-footnote">列車位置・到着予測は対応事業者が提供する場合のみ表示します。位置情報の更新間隔と精度も明示します。</p>';}
function currentCalendar(){const d=new Date();const day=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Tokyo",weekday:"short"}).format(d);return day==="Sat"||day==="Sun"?"weekend":"weekday";}
function parsePdfRows(items){
const rows=[];
for(const item of items){const y=Number(item.transform?.[5]);if(!Number.isFinite(y)||!item.str?.trim())continue;let row=rows.find(entry=>Math.abs(entry.y-y)<=3);if(!row){row={y,items:[]};rows.push(row);}row.items.push({x:Number(item.transform?.[4])||0,text:item.str.trim()});}
return rows.map(row=>{row.items.sort((a,b)=>a.x-b.x);const text=row.items.map(item=>item.text).join(" ");const hourMatch=text.match(/(?:^|\\s)([0-2]?\\d)(?:\\s|$)/);const minuteMatches=[...text.matchAll(/(?:^|\\s)([0-5]\\d)(?=\\s|$)/g)].map(match=>match[1]);return {hour:hourMatch?Number(hourMatch[1]):null,minutes:[...new Set(minuteMatches)],text};}).filter(row=>row.hour!==null&&row.minutes.length).sort((a,b)=>a.hour-b.hour);
}
async function importTimetablePdf(file){
const status=document.querySelector("#pdf-import-status"),preview=document.querySelector("#pdf-import-preview");
if(!status||!preview)return;
preview.replaceChildren();
if(!file){status.textContent="PDF未選択。";return;}
if(file.type!=="application/pdf"&&!file.name.toLowerCase().endsWith(".pdf")){status.textContent="PDFファイルを選択してください。";return;}
if(file.size>20*1024*1024){status.textContent="ファイルが大きすぎます。20MB以下のPDFを選択してください。";return;}
if(!window.pdfjsLib){status.textContent="PDF解析ライブラリを読み込めません。ページを再読み込みしてください。";return;}
status.textContent="PDFの文字情報を解析しています…";
try{
const bytes=await file.arrayBuffer();
window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const task=window.pdfjsLib.getDocument({data:new Uint8Array(bytes),isEvalSupported:false,useSystemFonts:false});
const pdf=await task.promise;
if(pdf.numPages>100)throw new Error("ページ数が上限（100ページ）を超えています。");
let fullText="",pageRows=[];
for(let n=1;n<=pdf.numPages;n++){
const page=await pdf.getPage(n),content=await page.getTextContent();
const items=content.items.filter(x=>typeof x.str==="string"&&x.str.trim());
fullText+="\n"+items.map(x=>x.str).join(" ");
pageRows.push(...parsePdfRows(items));
}
if(fullText.trim().length<20)throw new Error("文字情報を十分に取得できません。画像だけのPDFには対応していません。");
if(!pageRows.length)throw new Error("時刻表の行構造を検出できませんでした。文字情報の抽出結果を確認してください。");
const station=document.querySelector("#pdf-station")?.value||"川崎";
const direction=document.querySelector("#pdf-direction")?.value||"toward-tachikawa";
const selected=document.querySelector("#pdf-calendar")?.value||"auto";
const calendar=selected==="auto"?currentCalendar():selected;
const label=calendar==="weekday"?"平日":calendar==="weekend"?"土曜・休日":"特別ダイヤ";
status.textContent="解析完了："+pdf.numPages+"ページ／時刻表らしい行 "+pageRows.length+"行。曜日区分："+label+"（"+(selected==="auto"?"端末日付から自動選択":"手動選択")+"）";
const wrap=document.createElement("div");wrap.className="pdf-review";
const title=document.createElement("strong");title.textContent=station+"駅・"+(direction==="toward-tachikawa"?"立川方面":"川崎方面")+"・"+label+"候補";
const warning=document.createElement("p");warning.textContent="以下はPDFから抽出した時刻候補です。列・行先・方面の対応は自動確定していません。原本と照合し、確認できたものだけ利用してください。";
const list=document.createElement("div");list.className="pdf-time-candidates";
for(const row of pageRows){const line=document.createElement("div");line.className="pdf-time-row";const hour=document.createElement("strong");hour.textContent=String(row.hour)+"時";const times=document.createElement("span");times.textContent=row.minutes.map(minute=>String(row.hour).padStart(2,"0")+":"+minute).join("　");line.append(hour,times);list.append(line);}
const raw=document.createElement("details");const summary=document.createElement("summary");summary.textContent="抽出したPDF文字情報を確認";const pre=document.createElement("pre");pre.textContent=fullText.slice(0,30000);raw.append(summary,pre);
wrap.append(title,warning,list,raw);preview.replaceChildren(wrap);
}catch(error){status.textContent="解析できませんでした："+error.message;preview.replaceChildren();}
}
async function loadNambuTimetable(){
const host=document.querySelector("#nambu-timetable-results");
if(!host)return;
try{
const response=await fetch("assets/data/nambu-timetable.json",{cache:"no-store"});
if(!response.ok)throw new Error("local timetable file unavailable");
const data=await response.json();
if(data?.schemaVersion!==1||data?.line?.id!=="JR-NAMBU"||!Array.isArray(data?.stations)||!Array.isArray(data?.services))throw new Error("invalid timetable structure");
const selectedStation=document.querySelector("#nambu-station")?.value||"川崎";
const direction=document.querySelector("#nambu-direction")?.value||"toward-tachikawa";
const calendar=document.querySelector("#nambu-calendar")?.value||"weekday";
const station=data.stations.find(item=>item.name===selectedStation);
const services=data.services.filter(item=>item.stationId===station?.id&&item.direction===direction&&item.calendar===calendar);
if(!data.metadata?.redistributionAllowed||!data.metadata?.license||services.length===0){
host.innerHTML='<div class="train-empty"><span class="train-empty-mark">—</span><strong>時刻表データはまだ登録されていません</strong><p>利用許諾を確認したデータが登録されるまで、発車時刻は表示しません。未確認の時刻や推測値を案内に使うことはありません。</p><span class="train-mono">DATA: NOT AUTHORIZED OR NOT AVAILABLE</span></div>';
return;
}
const rows=services.filter(item=>typeof item.departure==="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(item.departure)).sort((a,b)=>a.departure.localeCompare(b.departure));
if(rows.length!==services.length)throw new Error("invalid departure value");
const table=document.createElement("table");table.className="nambu-timetable-table";
const head=document.createElement("thead");head.innerHTML="<tr><th>発車時刻</th><th>行先</th><th>種別</th></tr>";table.append(head);
const body=document.createElement("tbody");
for(const item of rows){const tr=document.createElement("tr");for(const value of [item.departure,item.destination,item.trainType||"—"]){const td=document.createElement("td");td.textContent=value;tr.append(td);}body.append(tr);}
table.append(body);
const note=document.createElement("p");note.className="train-footnote";note.textContent="出典："+data.metadata.source+" ／ ライセンス："+data.metadata.license+" ／ 基準日："+data.metadata.effectiveFrom;
host.replaceChildren(table,note);
}catch(error){host.innerHTML='<div class="train-empty"><strong>時刻表データを安全に読み込めませんでした</strong><p>データ形式またはファイルを確認してください。時刻は表示していません。</p><span class="train-mono">DATA: VALIDATION FAILED</span></div>';}
}
const screens={overview,lines,stations,timetable,operations,trains};
function board(){return `<section class="train-board-view"><header class="train-board-top"><div><p>TRANSITBOARD　／　鉄道発車案内</p><h1>発車案内</h1></div><div class="train-board-clock"><span id="train-board-date">----年--月--日</span><strong id="train-board-time">--:--:--</strong></div></header><div class="train-board-columns"><span>発車時刻</span><span>行先</span><span>列車種別</span><span>番線</span><span>運行情報</span></div><div class="train-board-empty"><span>運行データ未接続</span><p>実際の発車情報を取得できていません。<br>現在、列車・時刻・番線は表示していません。</p></div><footer><span>情報提供元：未接続</span><span>情報の更新：未取得</span><span>情報不明 ≠ 平常運転</span></footer></section>`;}
function render(){if(active==="timetable")queueMicrotask(loadNambuTimetable);const nav=tabs.map(([id,label])=>`<button class="train-tab ${active===id?"is-active":""}" data-train-tab="${id}" aria-current="${active===id?"page":"false"}">${label}</button>`).join("");return `<div class="train-workspace">${large?`<div class="train-toolbar train-board-toolbar"><button class="train-large-toggle" data-train-large aria-pressed="true">通常画面に戻る　×</button></div><div class="train-screen">${board()}</div>`:`<div class="train-toolbar"><div class="train-tabs" role="tablist" aria-label="鉄道情報メニュー">${nav}</div><button class="train-large-toggle" data-train-large aria-pressed="false">大画面の発車案内 ↗</button></div><div class="train-screen" role="tabpanel">${screens[active]()}</div>`}</div>`;}
function updateClock(){const d=new Date(),date=document.querySelector("#train-board-date"),time=document.querySelector("#train-board-time");if(date)date.textContent=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"}).format(d);if(time)time.textContent=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(d);}
document.addEventListener("click",e=>{const tab=e.target.closest("[data-train-tab]");if(tab){active=tab.dataset.trainTab;const host=document.querySelector("#page-view");if(host&&location.hash==="#train")host.innerHTML=render();updateClock();return;}if(e.target.closest("[data-train-large]")){large=!large;document.documentElement.classList.toggle("train-large-mode",large);const host=document.querySelector("#page-view");if(host&&location.hash==="#train")host.innerHTML=render();updateClock();}});
document.addEventListener("change",e=>{
if(!["nambu-station","nambu-direction","nambu-calendar"].includes(e.target.id))return;loadNambuTimetable();
const stationSelect=document.querySelector("#nambu-station");
const directionSelect=document.querySelector("#nambu-direction");
const station=stationSelect?.value||"川崎";
const stationIndex=nambuStations.indexOf(station);
const towardTachikawa=directionSelect?.querySelector('option[value="toward-tachikawa"]');
const towardKawasaki=directionSelect?.querySelector('option[value="toward-kawasaki"]');
if(towardTachikawa)towardTachikawa.disabled=stationIndex===nambuStations.length-1;
if(towardKawasaki)towardKawasaki.disabled=stationIndex===0;
if(stationIndex===0&&directionSelect)directionSelect.value="toward-tachikawa";
if(stationIndex===nambuStations.length-1&&directionSelect)directionSelect.value="toward-kawasaki";
const direction=directionSelect?.value==="toward-kawasaki"?"川崎方面":"立川方面";
const calendar=document.querySelector("#nambu-calendar")?.value==="weekend"?"土曜・休日":"平日";
const summary=document.querySelector("#nambu-selection strong");
if(summary)summary.textContent=station+"駅 ／ "+direction+" ／ "+calendar;
});
document.addEventListener("change",e=>{if(e.target.id==="timetable-pdf")importTimetablePdf(e.target.files?.[0]);});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&large){large=false;document.documentElement.classList.remove("train-large-mode");const host=document.querySelector("#page-view");if(host&&location.hash==="#train")host.innerHTML=render();}});
window.setInterval(updateClock,1000);
window.TransitTrain=Object.freeze({render});
})();