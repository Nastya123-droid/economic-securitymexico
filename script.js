"use strict";
const WB = "https://data.worldbank.org/indicator/";
const L = {ok: ["Задовільний", "b-ok"], warn: ["Незадовільний", "b-warn"], dan: ["Небезпечний", "b-danger"], abs: ["Абсолютна небезпека", "b-abs"]};
const Y10 = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

const D = [
 {t: "Урожайність зернових культур", u: "ц/га", years: Y10, series: [["Урожайність, ц/га", [34.701, 37.488, 37.997, 38.263, 39.924, 38.065, 38.789, 39.502, 42.622, 37.517]]],
  avg: 38.49, int: "[35; 45)", b: [35, 45], lv: "ok", tr: 1, src: [["AG.YLD.CREL.KG", "Урожайність зернових (кг/га)"]],
  tx: "Урожайність зросла з 34,7 ц/га у 2015 р. до піку 42,6 ц/га у 2023 р., але у 2024 р. впала до 37,5 ц/га (−12 % за рік). Середнє значення потрапляє до задовільної зони."},
 {t: "Очікувана тривалість життя жінок", u: "років", years: Y10, series: [["Жінки, років", [76.929, 76.962, 76.972, 77.13, 77.422, 74.109, 73.352, 76.966, 77.811, 77.999]]],
  avg: 76.57, int: "[75; 78)", b: [75, 78], lv: "ok", tr: 1, src: [["SP.DYN.LE00.FE.IN", "Тривалість життя жінок"]],
  tx: "До 2019 р. показник зростав до 77,4 року, у 2020–2021 рр. знизився до 73,4 (наслідки пандемії COVID-19), а у 2024 р. досяг максимуму 78,0 року."},
 {t: "Очікувана тривалість життя чоловіків", u: "років", years: Y10, series: [["Чоловіки, років", [71.883, 71.738, 71.5, 71.422, 71.587, 66.89, 66.232, 70.918, 72.243, 72.443]]],
  avg: 70.69, int: "[70; 75)", b: [70, 75], lv: "warn", tr: -1, src: [["SP.DYN.LE00.MA.IN", "Тривалість життя чоловіків"]],
  tx: "Показник знизився з 71,9 до 66,2 року у 2021 р. і відновився до 72,4 у 2024 р. Середнє 70,7 року лише ненабагато перевищує нижню межу інтервалу. За даними курсу загальний тренд негативний, а розрив із жінками становить близько 5,6 року."},
 {t: "Смертність немовлят (дівчата)", u: "на 1000 новонароджених", years: Y10, series: [["Дівчата, на 1000", [13.5, 13.2, 12.9, 12.6, 12.3, 12, 11.8, 11.5, 11.2, 10.8]]],
  avg: 12.18, int: "(11; 1000]", b: [11], lv: "abs", tr: 1, src: [["SP.DYN.IMRT.FE.IN", "Смертність немовлят, дівчата"]],
  tx: "Показник послідовно знижується з 13,5 до 10,8. У 2024 р. він уперше опустився нижче порога 11, тобто вийшов із зони абсолютної небезпеки, хоча середнє за період становить 12,2."},
 {t: "Смертність немовлят (хлопчики)", u: "на 1000 новонароджених", years: Y10, series: [["Хлопчики, на 1000", [16.5, 16.2, 15.8, 15.4, 15.1, 14.7, 14.4, 14, 13.6, 13.3]]],
  avg: 14.9, int: "(11; 1000]", b: [11], lv: "abs", tr: 1, src: [["SP.DYN.IMRT.MA.IN", "Смертність немовлят, хлопчики"]],
  tx: "Смертність знизилася з 16,5 до 13,3, але в усі роки залишалася вищою за поріг 11. У 2024 р. вона була на 2,5 пункту більшою, ніж у дівчат."},
 {t: "Коефіцієнт покриття імпорту експортом", u: "разів", years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  series: [["Коефіцієнт покриття", [0.947, 0.951, 0.948, 0.990, 1.043, 0.955, 0.936, 0.962, 0.977, 0.984]], ["Експорт, % ВВП", [36.82, 37.51, 39.04, 38.53, 39.24, 40.57, 42.93, 36.15, 37.28, 39.65]], ["Імпорт, % ВВП", [38.87, 39.44, 41.17, 38.93, 37.62, 42.5, 45.87, 37.59, 38.14, 40.28]]], chart: [0],
  avg: 0.969, int: "[0,95; 0,975)", b: [0.95, 0.975], lv: "warn", tr: 1, src: [["NE.EXP.GNFS.ZS", "Експорт товарів і послуг (% ВВП)"], ["NE.IMP.GNFS.ZS", "Імпорт товарів і послуг (% ВВП)"]],
  tx: "Покриття зросло з 0,947 до 0,984. Лише у 2020 р. експорт перевищив імпорт (1,043), коли імпорт різко скоротився. У решту років країна мала торговельний дефіцит."},
 {t: "Витрати на дослідження та розробки", u: "% ВВП", years: Y10, series: [["R&D, % ВВП", [0.415, 0.376, 0.320, 0.298, 0.276, 0.292, 0.273, 0.257, 0.267, 0.254]]],
  avg: 0.303, int: "(0; 0,5)", b: [0.5], lv: "abs", tr: -1, src: [["GB.XPD.RSDV.GD.ZS", "Витрати на R&D (% ВВП)"]],
  tx: "Витрати скоротилися з 0,41 % до 0,25 % ВВП (приблизно на 39 %). У 2024 р. зафіксовано мінімум за весь період, а показник становить лише половину від верхньої межі 0,5 %."},
 {t: "Співвідношення доходів найбагатших і найбідніших 10 %", u: "разів", years: [2006, 2008, 2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024],
  series: [["Співвідношення, разів", [26.33, 28.36, 23.25, 24.75, 23.24, 19.68, 19.26, 17.55, 16.38, 15.9]], ["Частка найбагатших, %", [39.5, 39.7, 37.2, 39.6, 39.5, 37.4, 36.6, 35.1, 34.4, 33.4]], ["Частка найбідніших, %", [1.5, 1.4, 1.6, 1.6, 1.7, 1.9, 1.9, 2, 2.1, 2.1]]], chart: [0],
  avg: 21.47, int: "> 7", b: [7], lv: "abs", tr: 1, src: [["SI.DST.10TH.10", "Частка доходу найбагатших 10 %"], ["SI.DST.FRST.10", "Частка доходу найбідніших 10 %"]],
  tx: "Розрив скоротився з 26,3 до 15,9 раза, проте залишається більш ніж удвічі вищим за поріг 7. У 2024 р. 10 % найбагатших мали 33,4 % доходів, а 10 % найбідніших лише 2,1 %."},
 {t: "Борг центрального уряду", u: "% ВВП", years: [2019, 2020, 2021, 2022, 2023, 2024], series: [["Борг, % ВВП", [41.33, 45.84, 44.86, 43.97, 45.15, 50.27]]],
  avg: 45.24, int: "(40; 50]", b: [40, 50], lv: "dan", tr: -1, src: [["GC.DOD.TOTL.GD.ZS", "Борг центрального уряду (% ВВП)"]],
  tx: "Борг зріс із 41,3 % ВВП у 2019 р. до 50,3 % у 2024 р. і вперше вийшов за верхню межу 50 %. Дані доступні лише за 2019–2024 рр."}
];

const f = (n) => String(n).replace(".", ",");
const badge = (k) => `<span class="badge ${L[k][1]}">${L[k][0]}</span>`;
const trend = (t) => t > 0 ? '<span class="t-pos">позитивний</span>' : '<span class="t-neg">негативний</span>';
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

// зведена таблиця
document.getElementById("sumTable").innerHTML =
 "<thead><tr><th>Показник</th><th>Середнє</th><th>Інтервал</th><th>Рівень</th><th>Тренд</th></tr></thead><tbody>" +
 D.map((d, i) => `<tr><td><a href="#c${i}">${d.t}</a>, ${d.u}</td><td>${f(d.avg)}</td><td>${d.int}</td><td>${badge(d.lv)}</td><td>${trend(d.tr)}</td></tr>`).join("") + "</tbody>";

// картки показників
document.getElementById("cards").innerHTML = D.map((d, i) => {
  const rows = d.series.map(s => `<tr><td>${s[0]}</td>${s[1].map(v => `<td>${f(v)}</td>`).join("")}</tr>`).join("");
  return `<article class="card" id="c${i}"><h3>${d.t}</h3>
  <p class="meta">${badge(d.lv)}<span>Інтервал: <b>${d.int}</b></span><span>Середнє: <b>${f(d.avg)}</b> ${d.u}</span><span>Тренд: ${trend(d.tr)}</span></p>
  <div class="chartbox"><canvas id="ch${i}" role="img" aria-label="Графік: ${d.t}"></canvas></div>
  <p>${d.tx}</p>
  <button class="tg" type="button" aria-expanded="false" data-i="${i}">Показати таблицю</button>
  <div class="tablewrap" id="tb${i}" hidden><table><thead><tr><th>Показник</th>${d.years.map(y => `<th>${y}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div></article>`;
}).join("");

document.getElementById("cards").addEventListener("click", (e) => {
  const b = e.target.closest("button.tg"); if (!b) return;
  const w = document.getElementById("tb" + b.dataset.i), open = w.hidden;
  w.hidden = !open; b.setAttribute("aria-expanded", open); b.textContent = open ? "Сховати таблицю" : "Показати таблицю";
});

// джерела
document.getElementById("srcList").innerHTML = [...new Map(D.flatMap(d => d.src).map(s => [s[0], s])).values()]
  .map(s => `<li><a href="${WB + s[0]}" target="_blank" rel="noopener">${s[1]}</a> — Світовий банк</li>`).join("");

// графіки
if (window.Chart) {
  Chart.defaults.font.family = '"Source Sans 3", Arial, sans-serif';
  const navy = css("--navy"), ref = "#a61e2e";
  D.forEach((d, i) => {
    const ds = (d.chart || [0]).map(k => ({label: d.series[k][0], data: d.series[k][1], borderColor: navy, backgroundColor: navy, tension: .2, pointRadius: 4}));
    d.b.forEach((v, j) => ds.push({label: "Межа інтервалу: " + f(v), data: d.years.map(() => v), borderColor: ref, borderDash: [6, 5], pointRadius: 0, borderWidth: 1.5}));
    new Chart(document.getElementById("ch" + i), {type: "line", data: {labels: d.years, datasets: ds},
      options: {responsive: true, maintainAspectRatio: false, plugins: {legend: {position: "bottom"}}, scales: {y: {title: {display: true, text: d.u}}}}});
  });
  const cnt = ["ok", "warn", "dan", "abs"].map(k => D.filter(d => d.lv === k).length);
  new Chart(document.getElementById("sumChart"), {type: "bar",
    data: {labels: ["Задовільний", "Незадовільний", "Небезпечний", "Абсолютна небезпека"], datasets: [{data: cnt, backgroundColor: [css("--ok"), css("--warn"), css("--danger"), css("--abs")]}]},
    options: {responsive: true, maintainAspectRatio: false, plugins: {legend: {display: false}}, scales: {y: {beginAtZero: true, ticks: {stepSize: 1}, title: {display: true, text: "Кількість показників"}}}}});
}
