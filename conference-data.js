/* ============================================================
   학회 마감 정보 — 학회 탭 내용은 이 파일만 고치면 됩니다
   · 마감 시각은 deadline 에 UTC 로 적어요 (끝에 Z). 댈러스 시간과 D-day 는 자동으로 계산돼요.
     예) 13:00 CET = 12:00 UTC → "2027-01-12T12:00:00Z"
         23:59 PST = 다음 날 07:59 UTC → "2027-01-14T07:59:00Z"
   · official 에는 공식 페이지에 적힌 시각을 그대로 적어 두세요 (확인용).
   · 아직 발표 안 된 마감은 deadline: null 로 두면 '미정'으로 나와요.
   · 다녀온 학회 발표는 data.js 의 talks 에서 가져와요 (여기에 따로 적지 않아요).
   · checked: 마지막으로 공식 페이지와 대조한 날짜
   ============================================================ */
var CONFERENCES = {

  checked: "2026-12-13",

  list: [
    { id: "egu2027",
      short: "EGU 2027",
      name: "EGU General Assembly 2027",
      where: { ko: "오스트리아 빈 + 온라인", en: "Vienna, Austria & online" },
      us: false,
      start: "2027-04-04", end: "2027-04-09",
      url: "https://www.egu27.eu/",
      abstract: { deadline: "2027-01-12T12:00:00Z", official: "12 Jan 2027, 13:00 CET" },
      grant: { deadline: "2026-12-01T12:00:00Z", official: "1 Dec 2026, 13:00 CET",
               ko: "Roland Schlich Travel Support — 이 날까지 초록을 먼저 제출해야 함 (1저자·발표자 본인)",
               en: "Roland Schlich Travel Support — abstract must be submitted by this date (first & presenting author)" },
      notify: { ko: "2027년 2월 4–5일", en: "4–5 Feb 2027" },
      journals: ["Solid Earth", "NHESS"] },

    { id: "ssa2027",
      short: "SSA 2027",
      name: "Seismological Society of America Annual Meeting 2027",
      where: { ko: "미국 워싱턴주 시애틀", en: "Seattle, Washington, USA" },
      us: true,
      start: "2027-04-20", end: "2027-04-24",
      url: "https://meetings.seismosoc.org/",
      abstract: { deadline: "2027-01-14T07:59:00Z", official: "13 Jan 2027, 11:59 PM Pacific" },
      grant: { deadline: null, closed: true,
               ko: "2027 Travel Grant 접수 마감됨 (지도교수 추천서 마감 2026년 11월 30일)",
               en: "2027 travel grants are closed (advisor letter was due 30 Nov 2026)" },
      notify: null,
      journals: ["BSSA", "SRL", "The Seismic Record"] },

    { id: "aogs2027",
      short: "AOGS 2027",
      name: "Asia Oceania Geosciences Society 24th Annual Meeting",
      where: { ko: "싱가포르 마리나 베이 샌즈", en: "Marina Bay Sands, Singapore" },
      us: false,
      start: "2027-07-25", end: "2027-07-30",
      url: "https://www.asiaoceania.org/aogs2027/",
      abstract: { deadline: "2027-01-15T15:59:00Z", official: "15 Jan 2027, 23:59 SGT (GMT+8)" },
      grant: { deadline: "2027-01-15T15:59:00Z", official: "15 Jan 2027, 23:59 SGT",
               ko: "Funding request 는 초록과 같은 마감 (지원 결과 2027년 3월 8–12일)",
               en: "Funding requests share the abstract deadline (decisions 8–12 Mar 2027)" },
      notify: { ko: "2027년 2월 15–19일", en: "15–19 Feb 2027" },
      journals: ["Geoscience Letters"] },

    { id: "iugg2027",
      short: "IUGG 2027",
      name: "29th IUGG General Assembly (incl. IASPEI)",
      where: { ko: "인천 송도 컨벤시아", en: "Songdo ConvensiA, Incheon, Korea" },
      us: false,
      start: "2027-07-16", end: "2027-07-22",
      url: "https://iugg2027korea.org/",
      abstract: { deadline: "2027-02-16T14:59:00Z", official: "16 Feb 2027 (시각 미표기 — 23:59 KST 로 가정)",
                  assumed: true },
      grant: { deadline: "2027-02-16T14:59:00Z", official: "16 Feb 2027",
               ko: "Travel grant 는 초록과 같은 날 마감", en: "Travel grants close with abstracts" },
      notify: null,
      journals: [] },

    { id: "scec2027",
      short: "SCEC 2027",
      name: "SCEC Annual Meeting 2027 (Statewide California Earthquake Center)",
      where: { ko: "미국 (장소 미발표)", en: "USA (venue not yet announced)" },
      us: true,
      start: "2027-09-12", end: "2027-09-15",
      url: "https://www.scec.org/events/",
      abstract: { deadline: null,
                  ko: "미발표 (참고: SCEC2026 은 8월 4일 마감)", en: "Not announced (SCEC2026 closed 4 Aug)" },
      grant: { deadline: null,
               ko: "미발표 (학생 여비 지원이 있었음)", en: "Not announced (travel support offered in past years)" },
      notify: null,
      journals: [] },

    { id: "agu2027",
      short: "AGU 2027",
      name: "AGU Annual Meeting 2027",
      where: { ko: "미국 워싱턴 D.C. + 온라인", en: "Washington, D.C., USA & online" },
      us: true,
      start: "2027-12-13", end: "2027-12-17",
      url: "https://www.agu.org/agu27",
      abstract: { deadline: null,
                  ko: "미발표 (참고: AGU26 은 8월 5일 마감)", en: "Not announced (AGU26 closed 5 Aug)" },
      grant: { deadline: null,
               ko: "미발표 (참고: AGU26 은 8월 12일 마감)", en: "Not announced (AGU26 closed 12 Aug)" },
      notify: null,
      journals: ["JGR: Solid Earth", "GRL", "AGU Advances"] }
  ]
};
