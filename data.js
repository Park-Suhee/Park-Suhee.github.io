/* ============================================================
   사이트 내용 — 내용은 이 파일만 고치면 됩니다
   · 항목 사이에는 쉼표(,) 가 필요하고, 마지막 항목 뒤에는 필요 없어요
   · 따옴표는 반드시 곧은 따옴표(") 를 쓰세요
   · { ko: "한글", en: "English" } 에서 한쪽만 적으면 다른 쪽에도 같은 글이 나와요
   ============================================================ */
var SITE = {

  show: { cv: true },   // CV 파일(Suhee_Park_CV.pdf)을 올린 뒤 true 로 바꾸세요

  profile: {
    name: { ko: "박수희", en: "Suhee Park" },
    role: { ko: "지진학 박사과정 · Southern Methodist University, 댈러스",
            en: "Ph.D. student in Seismology · Southern Methodist University, Dallas" },
    photo: "images/profile.jpg",
    intro: {
      ko: ["지진파 자료를 이용하여 지구 내부에서 발생하는 지진의 특성을 분석하고 있어요. 석사과정 때는 캐나다에서 발생하는 수압파쇄로 인한 유발지진의 특성을 분석하고 규모식을 개발하였고, 현재는 영덕 해역에서 발생하는 지진을 분석하고 있습니다.",
           "아직 명확한 박사과정 주제는 없지만, 지진계로 할 수 있는 다양한 연구에 관심이 있습니다."],
      en: ["I use seismic data to characterize earthquakes occurring inside the Earth. During my master’s, I analyzed earthquakes induced by hydraulic fracturing in Canada and developed a magnitude scale for the study area. I am now analyzing earthquakes off the coast of Yeongdeok, South Korea.",
           "I have not settled on a dissertation topic yet, but I am interested in the wide range of research that seismometers make possible."]
    }
  },

  contact: { email: "suheep@smu.edu", affiliation: "Southern Methodist University, Dallas, TX", advisor: "Heather DeShon" },

  keywords: [
    { ko: "자연지진", en: "Natural earthquakes" },
    { ko: "지진 위치결정", en: "Earthquake location" },
    { ko: "지진 규모 추정", en: "Magnitude estimation" },
    { ko: "지진원 특성", en: "Source characterization" },
    { ko: "지진 관측", en: "Seismic monitoring" },
    { ko: "한반도 지진 활동", en: "Seismicity of the Korean Peninsula" }
  ],

  links: [
    { ko: "GitHub", en: "GitHub", url: "https://github.com/Park-Suhee" },
    { ko: "Google Scholar", en: "Google Scholar", url: "https://scholar.google.com/citations?user=2pWikIQAAAAJ&hl=en" },
    { ko: "ORCID", en: "ORCID", url: "https://orcid.org/0000-0001-5731-8464" },
    { ko: "LinkedIn", en: "LinkedIn", url: "https://www.linkedin.com/in/suhee" },
    { ko: "Zenodo", en: "Zenodo", url: "https://zenodo.org/records/17865685" }
  ],

  news: [
    /* 새 소식은 맨 위에 추가하세요. date 는 연도만 적어도 돼요. */
    { date: "2026",
      ko: "Southern Methodist University 지구과학과 박사과정을 시작했습니다 (지도교수: Heather DeShon).",
      en: "Started my Ph.D. in Earth Sciences at Southern Methodist University (advisor: Heather DeShon)." },
    { date: "2026",
      ko: "SMU 'Earthquakes and Volcanoes' 과목 Shadow TA를 맡았습니다.",
      en: "Shadow Teaching Assistant for 'Earthquakes and Volcanoes' at SMU." },
    { date: "2026",
      ko: "첫 번째 논문이 Seismological Research Letters에 게재되었습니다.",
      en: "My first paper was published in Seismological Research Letters." },
    { date: "2025",
      ko: "대만 타이베이에서 열린 제12회 ACES 국제 워크숍에서 포스터를 발표했습니다.",
      en: "Presented a poster at the 12th ACES International Workshop in Taipei, Taiwan." },
    { date: "2025",
      ko: "중국 선양에서 열린 하이청 지진 50주년 지진예측 국제 심포지엄에서 포스터를 발표했습니다.",
      en: "Presented a poster at the International Symposium on Earthquake Forecasting (Haicheng Earthquake 50th Anniversary) in Shenyang, China." },
    { date: "2024",
      ko: "부산에서 열린 세계지질과학총회(IGC 2024)에서 포스터를 발표했습니다.",
      en: "Presented a poster at the International Geological Congress (IGC 2024) in Busan, Korea." },
    { date: "2023",
      ko: "오스트리아 빈에서 열린 EGU General Assembly 2023에서 포스터를 발표했습니다.",
      en: "Presented a poster at the EGU General Assembly 2023 in Vienna, Austria." }
  ],

  /* ---------- 연구 프로젝트 ----------
     연구 탭에 카드로 나열되고, 카드를 누르면 프로젝트 페이지가 열려요.
     새 프로젝트는 { ... } 블록을 통째로 복사해서 id 만 다르게 추가하세요.
     body 는 문단을 하나씩 따옴표로 묶어 쉼표로 이어 쓰세요 (비워 둬도 돼요).
     papers 에는 아래 publications 의 id 를 적으면 논문 카드가 붙어요.
     status: "ongoing"(진행 중) / "done"(완료 — 카드 색이 조금 더 진해요) */
  projects: [
    { id: "yeongdeok", status: "ongoing",
      title: { ko: "영덕 해역 지진 분석", en: "Earthquakes off the Yeongdeok coast" },
      meta: { ko: "박사과정 1학기 차 · 진행 중", en: "Ph.D., first semester · Ongoing" },
      summary: { ko: "영덕 앞바다, 특히 후포퇴 부근에서 발생하는 지진을 분석하고 있어요.",
                 en: "I am analyzing earthquakes that occur off the Yeongdeok coast, particularly near the Hupo Bank." },
      body: { ko: [ /* "추가 설명 문단" */ ], en: [ /* "Additional paragraph" */ ] },
      figures: [ /* { src: "images/fig.png", ko: "그림 설명", en: "Caption" } */ ],
      links: [ /* { ko: "데이터", en: "Data", url: "https://..." } */ ],
      papers: [] },

    { id: "kiskatinaw", status: "done",
      title: { ko: "캐나다 수압파쇄 유발지진", en: "Hydraulic-fracturing-induced earthquakes in Canada" },
      meta: { ko: "석사과정 · 첫 번째 논문", en: "M.S. · First paper" },
      summary: { ko: "캐나다 수압파쇄 시 발생하는 유발지진의 위치와 특성을 분석하고, 연구지역의 특성에 맞는 규모식을 개발하였습니다.",
                 en: "I analyzed the locations and characteristics of earthquakes induced by hydraulic fracturing in Canada and developed a magnitude scale suited to the study area." },
      /* 초록 (Park et al., 2026, SRL). 한국어는 번역본이에요. */
      bodyTitle: { ko: "초록 (번역)", en: "Abstract" },
      body: {
        ko: [ "캐나다 브리티시컬럼비아주 북동부의 Kiskatinaw 지진 모니터링 및 저감 구역(KSMMA)에서는 수압파쇄와 유체 주입으로 인한 유발지진이 증가해 왔으며, 이에 따라 국지규모(ML) 3.0 이상의 지진이 발생하면 산업 작업을 중단하도록 하는 규제가 시행되고 있다. 따라서 정확한 규모 추정이 매우 중요하지만, 널리 쓰이는 지역 ML 규모식은 KSMMA에서 흔한 얕은 근거리 지진의 규모를 잘못 추정할 수 있다. 이 한계를 해결하기 위해, 2020년 EON-ROSE 조밀 관측망 15개 관측소와 캐나다 지질조사소(GSC)–브리티시컬럼비아 석유가스위원회(BCOGC, 현 BCER) 유발지진 관측망 8개 관측소의 연속 지진 기록을 이용하여 KSMMA에 맞춘 ML 규모식을 개발하였다. 기존 카탈로그의 지진 정보로 자료를 보완하되, 파형은 다시 처리하고 Wood–Anderson 진폭을 동일한 방식으로 재측정하였다. 지진은 단기/장기 평균비(STA/LTA), 첨도, 연관, 매치드 필터 기법을 결합한 PALM 알고리즘으로 탐지하였고, 진원은 절대 위치(HYPOINVERSE-2000)와 상대 위치(hypoDD) 결정 방법으로 구하였다. ML은 Richter의 정의를 따르되 거리 보정의 기준 거리를 17 km로 두었으며, 관측소 보정값과 감쇠 계수는 일반화 선형 역산으로 구하였다. 진폭은 1 Hz 고역통과 필터를 적용한 수직 성분 Wood–Anderson 모의 지진기록에서 측정하였다. 최종 자료는 4,043개 지진으로 구성되며, ML은 −0.53에서 3.04 범위이다. 기존 규모식과 비교하면 새 규모식은 평균 약 0.3 낮은 규모를 일관되게 산출하였다. KSMMA 고유의 ML 규모식과 관측소 보정을 함께 적용하면 관측망 전체의 ML 추정이 더 일관되고 지진–관측소 규모 잔차의 흩어짐이 줄었다. 이 지역 맞춤형 ML 규모식은 KSMMA 유발지진의 특성 파악을 개선하고, 보다 신뢰할 수 있는 지진 재해 평가와 위험 관리에 기여한다." ],
        en: [ "The Kiskatinaw Seismic Monitoring and Mitigation Area (KSMMA) in northeastern British Columbia, Canada, has experienced increasing induced seismicity from hydraulic fracturing and fluid injection, prompting regulatory measures requiring the suspension of industrial operations for earthquakes of local magnitude (ML) 3.0 or greater. Accurate magnitude estimation is therefore critical, yet a widely used regional ML scale may misestimate shallow, near-source events typical of KSMMA. To address this limitation, we developed a KSMMA-calibrated ML scale using continuous seismic records during 2020 from 15 stations of the Earth-System Observing Network–Réseau d’Observation du Système terrestrE (EON-ROSE) dense array and eight stations of the Geological Survey of Canada (GSC)–British Columbia Oil and Gas Commission (BCOGC; now BC Energy Regulator, BCER) Induced Seismicity Study network. Event information from an existing catalog was used to supplement the dataset, but waveforms were reprocessed and Wood–Anderson amplitudes were remeasured uniformly. Earthquakes were detected using the phase-picking, association, location, and matched-filter (PALM) algorithm, which combines the ratio of short-term to long-term average, kurtosis, association, and matched-filter methods. Hypocenters were located with both absolute (HYPOINVERSE-2000) and relative (hypoDD) methods. The ML was developed following Richter’s definition, with distance corrections referenced to 17 km. Station corrections and attenuation coefficients were derived through generalized linear inversion. Amplitudes were measured on vertical-component Wood–Anderson simulated seismograms using a 1 Hz high-pass filter. The final dataset consisted of 4043 earthquakes, with ML values ranging from −0.53 to 3.04. Compared with previously used scales, the new calibration systematically yielded magnitudes approximately 0.3 units lower on average. Application of a KSMMA-specific ML scale, together with station corrections, yielded more consistent network-wide ML estimates and reduced scatter in event–station magnitude residuals. This regionally tailored ML scale improves characterization of induced seismicity in the KSMMA and supports more reliable seismic hazard assessment and risk management." ] },
      figures: [
        { src: "Figure/Figure3.png", en: "Characteristics of the combined magnitude catalog and station corrections in the KSMMA." },
        { src: "Figure/Figure5.png", en: "Independent cross‐validation using the Goerzen et al. (2024) catalog (2021–2022). Comparison of the catalog with previous local magnitude scales (BMK19 and BMK20)." }
      ],
      links: [
        { ko: "논문", en: "Paper", url: "https://doi.org/10.1785/0220260162" },
        { ko: "데이터", en: "Data", url: "https://zenodo.org/records/17865685" }
      ],
      papers: ["park2026"] }
  ],

  /* ---------- 논문 ----------
     role: "first" = 제1저자, "co" = 공저. 저자 목록에서 **내 이름**처럼 별표 두 개로 감싸면 굵게 나와요. */
  publications: [
    { id: "park2026", role: "first",
      title: "Improved Local Magnitude Estimation of Induced Earthquakes in the Kiskatinaw Seismic Monitoring and Mitigation Area, British Columbia, Canada",
      authors: "**Park, S.**, Heo, D., Kang, T.-S., Rhie, J., Kim, S., Lee, S.-J., Dettmer, J., and Eaton, D. W.",
      year: "2026", venue: "Seismological Research Letters", doi: "10.1785/0220260162",
      links: [ { ko: "데이터", en: "Data", url: "https://zenodo.org/records/17865685" } ] }
    /* 공저 논문 추가 예시 (앞 항목 끝에 쉼표를 붙이세요):
    , { id: "kim2025", role: "co",
        title: "논문 제목",
        authors: "Kim, A., **Park, S.**, Lee, B.",
        year: "2025", venue: "Journal Name", doi: "10.xxxx/xxxxx", links: [] } */
  ],

  /* ---------- 학력 · 경력 ---------- */
  education: [
    { years: "2026 – present", title: { ko: "박사과정", en: "Ph.D. student" },
      meta: { ko: "Earth Science, Southern Methodist University, 댈러스, 미국",
              en: "Earth Science, Southern Methodist University, Dallas, USA" } },
    { years: "2024 – 2026", title: { ko: "연구원", en: "Researcher" },
      meta: { ko: "Sustainable Earth and Environmental Dynamics (SEED) 연구소, 부산, 대한민국",
              en: "Sustainable Earth and Environmental Dynamics (SEED), Busan, South Korea" },
      note: { ko: "논문: Park, S., et al. (2026). Improved Local Magnitude Estimation of Induced Earthquakes in the Kiskatinaw Seismic Monitoring and Mitigation Area, British Columbia, Canada. Seismological Research Letters.",
              en: "Paper: Park, S., et al. (2026). Improved Local Magnitude Estimation of Induced Earthquakes in the Kiskatinaw Seismic Monitoring and Mitigation Area, British Columbia, Canada. Seismological Research Letters." },
      doi: "10.1785/0220260162" },
    { years: "2024", title: { ko: "석사", en: "M.S." },
      meta: { ko: "지구환경시스템과학과, 국립부경대학교, 부산, 대한민국",
              en: "Earth Environmental System Sciences, Pukyong National University, Busan, South Korea" },
      note: { ko: "논문: Characterization of microseismic sources in the Kiskatinaw area, British Columbia, Canada",
              en: "Thesis: Characterization of microseismic sources in the Kiskatinaw area, British Columbia, Canada" } },
    { years: "2022", title: { ko: "학사", en: "B.S." },
      meta: { ko: "지질환경과학과, 국립공주대학교, 공주, 대한민국",
              en: "Geoenvironmental Sciences, Kongju National University, Gongju, South Korea" },
      note: { ko: "캡스톤: 검층 자료를 이용한 셰일가스 저류층의 취성 분석에서 가스포화도에 의한 취성도의 왜곡과 보정 방법",
              en: "Capstone: 검층 자료를 이용한 셰일가스 저류층의 취성 분석에서 가스포화도에 의한 취성도의 왜곡과 보정 방법 (in Korean)" } }
  ],

  /* ---------- 학회 발표 ----------
     role: "coauthor" 로 쓰면 '공저' 표시가 붙고, presenter 에 발표자 이름을 적을 수 있어요 (생략하면 직접 발표) */
  talks: [
    { year: "2025", type: "Poster", venue: "12th ACES International Workshop, Taipei, Taiwan",
      authors: "**Park, S.**, Heo, D., Kang, T.-S., Lee, H., Jeong, H., Kim, H.",
      title: "Relocation and focal mechanisms of earthquakes in the Yeongdeok offshore area, South Korea, since 2000" },
    { year: "2025", type: "Poster", venue: "International Symposium on Earthquake Forecasting (Haicheng Earthquake 50th Anniversary), Shenyang, China",
      authors: "**Park, S.**, Heo, D., Kang, T.-S., Rhie, J., Kim, S., Lee, S.-J., Dettmer, J., Gilbert, H., Eaton, D.",
      title: "Improving magnitude estimation of induced earthquakes using local seismic networks in the Kiskatinaw area, British Columbia, Canada" },
    { year: "2024", type: "Poster", venue: "International Geological Congress (IGC) 2024, Busan, South Korea",
      authors: "**Park, S.**, Heo, D., Kang, T.-S., Rhie, J., Kim, S., Lee, S.-J., Dettmer, J.",
      title: "Impact of data fidelity for double-difference relocation: A case study of the Kiskatinaw microseismic monitoring, British Columbia, Canada" },
    { year: "2023", type: "Poster", venue: "EGU General Assembly 2023, Vienna, Austria",
      authors: "**Park, S.**, Heo, D., Kang, T.-S., Rhie, J., Kim, S., Dettmer, J.",
      title: "Characteristics of microseismicity in the Kiskatinaw area, northeastern British Columbia, Canada",
      url: "https://meetingorganizer.copernicus.org/EGU23/EGU23-11047.html" },
    { year: "2023", type: "Poster", venue: "EGU General Assembly 2023, Vienna, Austria", role: "coauthor",
      authors: "Kwon, K. B., Ahn, B. S., Heo, D., Baek, J., **Park, S.**, Kang, T.-S.",
      title: "Stratigraphic characterization of the Heunghae Basin, Korea, using horizontal-to-vertical spectral ratio of microtremor records",
      url: "https://meetingorganizer.copernicus.org/EGU23/EGU23-12610.html" },
    { year: "2022", type: "Poster", venue: "Fall Meeting of Korean Geological Societies, South Korea",
      authors: "**Park, S.**, Heo, D., Kang, T.-S., Rhie, J., Kim, S., Dettmer, J.",
      title: "Characteristics of microseismicity in the Kiskatinaw area, northeastern British Columbia, Canada" },
    { year: "2026", type: "Poster", venue: "2026 Joint Fall Meeting of Korean Geological Societies, South Korea",
      authors: "Kim, M., Heo, D., **Park, S.**, Kang, T.-S.",
      title: "Construction of a 3D seismic velocity model for the Buan area, Korea, using ray-traveltime forward modeling", role: "coauthor", presenter: "Minog Kim" }
    /* 새 발표는 맨 위에 추가하세요. authors 에서 **내 이름** 은 굵게, url 은 초록 링크(선택).
       공저 발표: role: "coauthor", presenter: "발표자 이름" */
  ],

  /* ---------- 현장 경력 ----------
     album 에 사진 앨범 id 를 적으면 '사진 보기' 링크가 붙어요. 새 항목은 맨 위에 추가하세요. */
  fieldwork: [
    { year: "2024", album: "Buan2024",
      ko: "부안 — 지진계·지오폰 설치 및 점검", en: "Buan, Korea — seismometer and geophone installation and maintenance" },
    { year: "2023", album: "Hongseong2023",
      ko: "홍성 — 지진계·지오폰 설치 및 점검", en: "Hongseong, Korea — seismometer and geophone installation and maintenance" },
    { year: "2022", album: "Pohang",
      ko: "포항 지열발전소 — 시추공 지진계 설치", en: "Pohang geothermal power plant, Korea — borehole seismometer installation" },
    { year: "2022", album: "Hallasan",
      ko: "한라산 — 지진계·지오폰 설치 및 점검", en: "Mt. Halla, Jeju, Korea — seismometer and geophone installation and maintenance" }
  ],

  /* ---------- 사용 도구 ----------
     ref 는 도구를 소개한 논문이에요 (doi 를 적으면 링크가 걸려요). 참고문헌이 없는 도구는 ref 를 빼세요. */
  tools: [
    { name: "PALM",
      ko: "연속 파형에서 지진 탐지·위상 발췌·연관·위치 결정·매치드 필터",
      en: "Earthquake detection, phase picking, association, location and matched filtering",
      ref: "Zhou, Y., Yue, H., Fang, L., Zhou, S., Zhao, L., & Ghosh, A. (2022). An earthquake detection and location architecture for continuous seismograms: Phase picking, association, location, and matched filter (PALM). Seismological Research Letters, 93(1), 413–425.",
      doi: "10.1785/0220210111" },
    { name: "HYPOINVERSE-2000",
      ko: "진원 절대 위치 결정", en: "Absolute earthquake location",
      ref: "Klein, F. W. (2002). User's guide to HYPOINVERSE-2000, a Fortran program to solve for earthquake locations and magnitudes. U.S. Geological Survey Open-File Report 02-171.",
      doi: "10.3133/ofr02171" },
    { name: "hypoDD",
      ko: "이중차분법 진원 정밀 재배치", en: "Double-difference earthquake relocation",
      ref: "Waldhauser, F., & Ellsworth, W. L. (2000). A double-difference earthquake location algorithm: Method and application to the Northern Hayward Fault, California. Bulletin of the Seismological Society of America, 90(6), 1353–1368.",
      doi: "10.1785/0120000006" },
    { name: "GMT 6",
      ko: "지도와 지진 분포도 작성", en: "Maps and seismicity figures",
      ref: "Wessel, P., Luis, J. F., Uieda, L., Scharroo, R., Wobbe, F., Smith, W. H. F., & Tian, D. (2019). The Generic Mapping Tools version 6. Geochemistry, Geophysics, Geosystems, 20, 5556–5564.",
      doi: "10.1029/2019GC008515" },
    { name: "Python",
      ko: "자료 처리와 분석", en: "Data processing and analysis" }
  ],

  teaching: [
    { term: "2026", course: "Earthquakes and Volcanoes", role: "Shadow Teaching Assistant", where: "Southern Methodist University" },
    { term: "2022", course: "Geophysics; Seismology", role: "Teaching Assistant", where: "Pukyong National University" }
  ],

  awards: [
    /* { year: "2026", ko: "장학금 또는 수상 이름", en: "Award or scholarship name" } — 금액은 적지 않아요 */
    { year: "2023", ko: "BK21 FOUR 대학원생 연구장학금, 부경대학교",
      en: "BK21 FOUR Graduate Research Scholarship, Pukyong National University" },
    { year: "2022, 2023", ko: "BK21 FOUR Graduate Mileage 장학금 (연구 실적 기반), 부경대학교",
      en: "BK21 FOUR Graduate Mileage Scholarship (research performance), Pukyong National University" },
    { year: "2022", ko: "지진방재분야 전문인력양성사업 장학금, 행정안전부",
      en: "Earthquake Disaster Prevention Specialist Training Program Scholarship, Ministry of the Interior and Safety, Korea" }
  ],

  /* ---------- 사진 앨범 (현장 조사, 학회 등) ----------
     사진 탭에 앨범 카드로 나열되고, 누르면 앨범 페이지가 열려요. 비어 있으면 사진 탭이 숨겨져요.
     type: "field"(현장) / "conference"(학회) / 그 외 자유롭게. cover 를 생략하면 첫 사진이 표지가 돼요. */
  albums: [
  { id: "ACES2025", type: "conference",
    title: { ko: "제12회 ACES 국제 워크숍 (대만 타이베이)", en: "12th ACES International Workshop, Taipei, Taiwan" },
    date: "2025", cover: "images/ACES2025/1762314252916.jpg",
    photos: [
      { src: "images/ACES2025/1762314252916.jpg", ko: "포스터 발표", en: "Poster presentation" },
      { src: "images/ACES2025/IMG_20250713_224803_094.jpg", ko: "포스터 세션", en: "Poster session" },
      { src: "images/ACES2025/1764309477681.jpg", ko: "답사", en: "Excursion" },
      { src: "images/ACES2025/20251108_103207.jpg", ko: "답사", en: "Excursion" },
      { src: "images/ACES2025/Screenshot_20251108_141112_Gallery.jpg", ko: "답사", en: "Excursion" }
    ] },
  { id: "Jeju2025", type: "trip",
    title: { ko: "2025 세계유산축전 제주 — 용암동굴 탐방", en: "2025 World Heritage Festival, Jeju — lava tube walk" },
    date: "2025",
    photos: [
      { src: "images/2025 Jeju World Heritage Festival/20250717_092000.jpg", ko: "용암동굴", en: "Lava tube" },
      { src: "images/2025 Jeju World Heritage Festival/20250717_093550.jpg", ko: "용암동굴", en: "Lava tube" },
      { src: "images/2025 Jeju World Heritage Festival/20250717_094551.jpg", ko: "용암동굴", en: "Lava tube" },
      { src: "images/2025 Jeju World Heritage Festival/20250717_094816.jpg", ko: "용암동굴", en: "Lava tube" },
      { src: "images/2025 Jeju World Heritage Festival/20250717_103109.jpg", ko: "용암동굴", en: "Lava tube" },
      { src: "images/2025 Jeju World Heritage Festival/20250717_104608.jpg", ko: "용암동굴", en: "Lava tube" }
    ] },
  { id: "ISEF2025", type: "conference",
    title: { ko: "하이청 지진 50주년 지진예측 국제 심포지엄 (중국 선양)",
             en: "International Symposium on Earthquake Forecasting — Haicheng Earthquake 50th Anniversary, Shenyang, China" },
    date: "2025", cover: "images/ISEF2025/20250710_163402.jpg",
    photos: [
      { src: "images/ISEF2025/20250710_163402.jpg", ko: "심포지엄 현장", en: "At the symposium" },
      { src: "images/ISEF2025/20250708_102346.jpg", ko: "심포지엄 현장", en: "At the symposium" },
      { src: "images/ISEF2025/20250708_102458.jpg", ko: "심포지엄 현장", en: "At the symposium" },
      { src: "images/ISEF2025/1752414574536.jpg", ko: "포스터 발표", en: "Poster presentation" },
      { src: "images/ISEF2025/1752414574977.jpg", ko: "포스터 발표", en: "Poster presentation" },
      { src: "images/ISEF2025/20250712_125010.jpg", ko: "답사", en: "Excursion" }
    ] },
  { id: "Buan2024", type: "field",
    title: { ko: "부안 현장 조사", en: "Fieldwork in Buan" },
    date: "2024",
    photos: [
      { src: "images/Buan2024/1732302842584.jpg", ko: "현장 조사", en: "Fieldwork" },
      { src: "images/Buan2024/1732302966799.jpg", ko: "현장 조사", en: "Fieldwork" }
    ] },
  { id: "Hongseong2023", type: "field",
    title: { ko: "홍성 현장 조사", en: "Fieldwork in Hongseong" },
    date: "2023",
    photos: [
      { src: "images/Hongseong2023/20231025_110415.jpg", ko: "현장 조사", en: "Fieldwork" },
      { src: "images/Hongseong2023/1698411210466.jpg", ko: "현장 조사", en: "Fieldwork" },
      { src: "images/Hongseong2023/1698411210657.jpg", ko: "현장 조사", en: "Fieldwork" }
    ] },
  { id: "EGU2023", type: "conference",
    title: { ko: "EGU General Assembly 2023 (오스트리아 빈)", en: "EGU General Assembly 2023, Vienna, Austria" },
    date: "2023", cover: "images/EGU2023/20230427_154050.jpg",
    photos: [
      { src: "images/EGU2023/20230427_154050.jpg", ko: "포스터 발표", en: "Poster presentation" },
      { src: "images/EGU2023/20230426_173445_837.jpg", ko: "EGU 학회장에서", en: "At EGU" },
      { src: "images/EGU2023/1682458450950.jpg", ko: "빈 슈테판 대성당", en: "St. Stephen's Cathedral, Vienna" },
      { src: "images/EGU2023/20230430_150429.jpg", ko: "브라티슬라바 성 (슬로바키아)", en: "Bratislava Castle, Slovakia" }
    ] },
  { id: "Hallasan", type: "field",
    title: { ko: "한라산 현장 조사", en: "Fieldwork on Hallasan, Jeju" },
    date: "2022",
    photos: [
      { src: "images/Hallasan/1659935712059.jpg", ko: "현장 조사", en: "Fieldwork" },
      { src: "images/Hallasan/1659934970781.jpg", ko: "현장 조사", en: "Fieldwork" },
      { src: "images/Hallasan/1659935699700.jpg", ko: "현장 조사", en: "Fieldwork" }
    ] },
  { id: "Pohang", type: "field",
    title: { ko: "포항 지열발전소 시추공 지진계 설치",
             en: "Borehole seismometer installation at the Pohang geothermal power plant" },
    date: "2022",
    photos: [
      { src: "images/Pohang/Pohang1.jpeg", ko: "지진계 설치", en: "Installing a seismometer in the borehole" },
      { src: "images/Pohang/Pohang2.jpeg", ko: "지진계 설치", en: "Installing a seismometer in the borehole" }
    ] }
   ],
};
