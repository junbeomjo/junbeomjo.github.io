// 홈 · 연구 · 연구성과의 논문 정보입니다. id는 개별 논문 주소로 계속 사용합니다.
// 심사 후 게재되면 같은 항목의 underReview를 지우고 연도와 서지정보(details, badge, doi)를 입력하세요.
// 홈에 표시할 논문과 연구 주제별 순서는 파일 아래의 id 목록에서 정합니다.
window.crecsPapers = [
  {
    "id": "tokyo-tides",
    "year": 2026,
    "journal": "Ocean Engineering",
    "details": "Vol. 357 · 125439",
    "badge": "SCIE",
    "doi": "10.1016/j.oceaneng.2026.125439",
    "title": "Numerical study on tide-surge interaction and sequential surge oscillations in Tokyo Bay",
    "authors": "Junbeom Jo, Yuji Araki, Toshitaka Baba, Sooyoul Kim, and Nobuhito Mori",
    "corresponding": "Junbeom Jo",
    "finding": {
      "ko": "도쿄만에서 태풍 파사이를 모의한 결과, 첫 해일이 간조에 겹쳐도 뒤이은 해일이 다음 만조와 만나 침수가 길어질 수 있었습니다.",
      "en": "In simulations of Typhoon Faxai in Tokyo Bay, a second surge coinciding with the next high tide prolonged flooding even when the first surge peaked at low tide."
    }
  },
  {
    "id": "surge-height",
    "year": 2026,
    "journal": "Coastal Engineering Journal",
    "details": "Vol. 68(2) · 176-194",
    "badge": "SCIE",
    "doi": "10.1080/21664250.2026.2630529",
    "title": "Statistical prediction of peak surge height from tropical cyclones under idealized coastal bathymetry",
    "authors": "Junbeom Jo, Sooyoul Kim, Jungsoo Kim, and Nobuhito Mori",
    "corresponding": "Junbeom Jo"
  },
  {
    "id": "ulsan-risk",
    "year": 2025,
    "journal": "Water",
    "details": "Vol. 17(19) · 2800",
    "badge": "SCIE",
    "doi": "10.3390/w17192800",
    "title": "Analysis of Flood Risk in Ulsan Metropolitan City, South Korea, Considering Urban Development and Changes in Weather Factors",
    "authors": "Changjae Kwak, Junbeom Jo, Jihye Han, Jungsoo Kim, and Sungho Lee",
    "corresponding": "Junbeom Jo"
  },
  {
    "id": "atmospheric-forcing",
    "year": 2025,
    "journal": "Ocean Engineering",
    "details": "Vol. 341 · 122540",
    "badge": "SCIE",
    "doi": "10.1016/j.oceaneng.2025.122540",
    "title": "Impact of atmospheric forcing on storm surge prediction between numerical weather model and parametric typhoon model",
    "authors": "Junbeom Jo, Sooyoul Kim, Masaya Toyoda, Yu-Lin Tsai, Jungsoo Kim, and Nobuhito Mori",
    "corresponding": "Junbeom Jo",
    "finding": {
      "ko": "태풍 힌남노 사례에서 수치실험으로 선정한 입력자료를 경험식에 적용했을 때 최대 폭풍해일고의 예측 오차(RMSE)는 17cm였습니다.",
      "en": "Using inputs selected through numerical experiments, an empirical formula predicted peak surge heights during Typhoon Hinnamnor with a root mean square error of 17 cm."
    }
  },
  {
    "id": "kansai-flooding",
    "year": 2025,
    "journal": "Journal of Hydrology",
    "details": "Vol. 661 · 133698",
    "badge": "SCIE",
    "doi": "10.1016/j.jhydrol.2025.133698",
    "title": "Coastal and pluvial compound flooding of surge, wave, tide, rainfall-runoff, sewer flow, and seawall failure at coastal urban areas",
    "authors": "Junbeom Jo, Sooyoul Kim, Jungsoo Kim, and Nobuhito Mori",
    "corresponding": "Junbeom Jo",
    "finding": {
      "ko": "태풍 제비로 인한 간사이국제공항의 침수를 재현한 결과, 월파로 유입된 물이 전체 침수량의 90.8%를 차지했습니다.",
      "en": "In a simulation of Typhoon Jebi at Kansai International Airport, waves overtopping the seawall accounted for 90.8% of the floodwater."
    }
  },
  {
    "id": "road-flow",
    "year": 2024,
    "journal": "Journal of Hydrology",
    "details": "Vol. 632 · 130838",
    "badge": "SCIE",
    "doi": "10.1016/j.jhydrol.2024.130838",
    "title": "Experimental Analysis of Road Surface Flow Characteristics",
    "authors": "Junbeom Jo and Jungsoo Kim",
    "corresponding": "Jungsoo Kim"
  },
  {
    "id": "wave-overtopping",
    "year": 2024,
    "journal": "Coastal Engineering",
    "details": "Vol. 189 · 104448",
    "badge": "SCIE",
    "doi": "10.1016/j.coastaleng.2023.104448",
    "title": "Combined storm surge and wave overtopping inundation based on fully coupled storm surge-wave-tide model",
    "authors": "Junbeom Jo, Sooyoul Kim, Nobuhito Mori, and Hajime Mase",
    "corresponding": "Sooyoul Kim",
    "finding": {
      "ko": "가상의 해안에서 태풍을 모의한 결과, 간조에 상륙해도 파도가 오랫동안 해안 방벽을 넘으면 넓은 지역이 잠길 수 있었습니다.",
      "en": "Simulations of an idealized coast showed that prolonged wave overtopping could cause extensive flooding even when a typhoon made landfall at low tide."
    }
  },
  {
    "id": "runoff-analysis",
    "year": 2022,
    "journal": "Water",
    "details": "Vol. 14(19) · 3132",
    "badge": "SCIE",
    "doi": "10.3390/w14193132",
    "title": "Deriving Optimal Analysis Method for Road Surface Runoff with Change in Basin Geometry and Grate Inlet Installation",
    "authors": "Junbeom Jo, Changjae Kwak, Jungsoo Kim, and Sooyoul Kim",
    "corresponding": "Changjae Kwak"
  },
  {
    "id": "road-runoff",
    "year": 2021,
    "journal": "Ecology and Resilient Infrastructure",
    "details": "Vol. 8(4) · 223-232",
    "badge": "KCI",
    "doi": "10.17820/eri.2021.8.4.223",
    "title": "Development of Rainfall-runoff Analysis Algorithm on Road Surface",
    "authors": "Junbeom Jo, Jungsoo Kim, and Changjae Kwak",
    "inKorean": true,
    "corresponding": "Jungsoo Kim"
  },
  {
    "id": "sewer-backflow",
    "year": 2021,
    "journal": "Journal of JSCE, Ser. B2, Coastal Engineering",
    "details": "Vol. 77(2) · I_253-I_258",
    "badge": "JSCE",
    "doi": "10.2208/kaigan.77.2_I_253",
    "title": "Development of a coupled coastal flood model of surge, wave, precipitation and sewer backflow for urban area",
    "authors": "Junbeom Jo, Sooyoul Kim, Hajime Mase, Nobuhito Mori, and Gozo Tsujimoto",
    "corresponding": "Sooyoul Kim"
  },
  {
    "id": "grate-inlets",
    "year": 2021,
    "journal": "Journal of Environmental Management",
    "details": "Vol. 279 · 111546",
    "badge": "SCIE",
    "doi": "10.1016/j.jenvman.2020.111546",
    "title": "Enhanced method for estimation of flow intercepted by drainage grate inlets on roads",
    "authors": "Jungsoo Kim, Changjae Kwak, and Junbeom Jo",
    "corresponding": "Changjae Kwak"
  },
  {
    "id": "junction-head-loss",
    "year": 2018,
    "journal": "Urban Water Journal",
    "details": "Vol. 15 · 780-789",
    "badge": "SCIE",
    "doi": "10.1080/1573062X.2018.1547408",
    "title": "Experimental estimation of the head loss coefficient at surcharged four-way junction manholes",
    "authors": "Junbeom Jo, Jungsoo Kim, and Seieui Yoon",
    "corresponding": "Jungsoo Kim"
  },
  {
    "id": "head-loss-reduction",
    "year": 2018,
    "journal": "Water",
    "details": "Vol. 10 · 1741",
    "badge": "SCIE",
    "doi": "10.3390/w10121741",
    "title": "Head Loss Reduction in Surcharged Four-Way Junction Manholes",
    "authors": "Jungsoo Kim, Junbeom Jo, and Seieui Yoon",
    "corresponding": "Jungsoo Kim"
  },
  {
    "id": "manhole-inflow",
    "year": 2017,
    "journal": "Journal of Korea Water Resources Association",
    "details": "Vol. 50 · 877-888",
    "badge": "KCI",
    "doi": "10.3741/JKWRA.2017.50.12.877",
    "title": "Development of head loss coefficient formula at surcharged four-way combining square manhole with variation of inlet flow",
    "authors": "Junbeom Jo, Jungsoo Kim, and Seieui Yoon",
    "inKorean": true,
    "corresponding": "Seieui Yoon"
  },
  {
    "id": "faxai-climate",
    "year": 2026,
    "journal": "Scientific Reports",
    "underReview": true,
    "title": "Contributions of climate and background mean-water level changes to storm surge inundation and damage under Typhoon Faxai in Tokyo Bay",
    "authors": "Junbeom Jo and Nobuhito Mori",
    "corresponding": "Junbeom Jo"
  },
  {
    "id": "cascading-damage",
    "year": 2026,
    "journal": "International Journal of Disaster Risk Reduction",
    "underReview": true,
    "title": "Cascading amplification from typhoon-intensity perturbations to potential surge-induced residential damage in Tokyo Bay",
    "authors": "Junbeom Jo, Nobuhito Mori, and Yuji Araki",
    "corresponding": "Junbeom Jo"
  }
];

// 홈 대표 논문은 각 논문의 finding.ko와 finding.en을 함께 표시합니다.
window.featuredPaperIds = ["tokyo-tides", "kansai-flooding", "atmospheric-forcing", "wave-overtopping"];

const researchPaperIds = {
  1: ["kansai-flooding", "wave-overtopping"],
  2: ["surge-height", "tokyo-tides"],
  3: ["faxai-climate"],
  4: ["cascading-damage", "ulsan-risk"],
};

function getRelatedPapers(theme) {
  return (researchPaperIds[theme] || [])
    .map(id => window.crecsPapers.find(paper => paper.id === id))
    .filter(Boolean)
    .map(paper => ({
      title: paper.title,
      meta: paper.journal + " · " + paper.year,
      href: paper.doi ? "https://doi.org/" + encodeURI(paper.doi) : "publications.html#" + encodeURIComponent(paper.id),
      underReview: paper.underReview,
    }));
}
