// K-MARBLE 20-Step Hapjeong LP Pub Scenario Logic for Genie (25, Spain)

const journeyStages20 = [
    {
        phase: "문제 인식 / 탐색",
        emotion: -1,
        emotionLabel: "😕 혼란 · 막막함 (-1)",
        steps: [
            {
                num: 1,
                title: "대표 관광지 구경 후 로컬 탐색 갈망",
                desc: "서울 여행 둘째 날, 경복궁과 명동을 둘러본 뒤 한국 현지인이 실제로 즐기는 색다른 장소를 방문하고 싶어함.",
                quote: "“유명한 곳은 거의 다 가봤는데, 이제는 서울 사람들이 실제로 노는 곳에 가보고 싶어.”",
                type: "situation"
            },
            {
                num: 2,
                title: "지도 앱/SNS 검색의 정보 장벽",
                desc: "검색 결과가 카페/음식점 위주로 반복되고 한국어 후기가 많으며, 가서 무엇을 해야 할지 알 수 없음.",
                quote: "“사진은 멋있어 보이는데 여기가 진짜 현지인들이 가는 곳인지, 가서 뭘 주문해야 하는지 설명이 없네.”",
                type: "pain"
            },
            {
                num: 3,
                title: "탐색 피로감 및 미션형 가이드 절감",
                desc: "여러 플랫폼을 번갈아 확인하는 피로감을 느끼며 단순 추천이 아닌 구체적 미션형 체험 가이드를 원함.",
                quote: "“그냥 장소 목록 말고, 어디에 가서 무엇을 하면 되는지 미션처럼 알려주는 서비스가 있으면 좋겠다.”",
                type: "pain"
            }
        ]
    },
    {
        phase: "사용 전 단계 (Onboarding)",
        emotion: 1,
        emotionLabel: "🙂 관심 · 안도 ➔ 😊 기대 · 호기심 (+1)",
        steps: [
            {
                num: 4,
                title: "K-MARBLE SNS 콘텐츠 발견",
                desc: "'Turn Seoul into Your Game Board' 게시물에서 합정 LP펍, 망원시장, 한강 피크닉 등 로컬 미션 발견.",
                quote: "“서울 여행을 게임처럼 한다고? 합정 LP펍 같은 곳도 미션으로 나오네. 이건 좀 다르다.”",
                type: "discovery"
            },
            {
                num: 5,
                title: "앱 설치 없는 모바일 웹 즉시 접속",
                desc: "복잡한 회원가입이나 앱 설치 없이 브라우저에서 바로 접속. 기본 언어 영어 설정 및 게스트 모드 제공.",
                quote: "“앱을 새로 설치하지 않아도 바로 시작할 수 있어서 좋다. 영어로 설명되어 있으니 부담도 없네.”",
                type: "action"
            },
            {
                num: 6,
                title: "GPS 위치 기반 주변 미션 확인",
                desc: "'Use My Location' 버튼으로 위치 허용 ➔ 합정 LP펍(0.8km), 망원시장(1.4km), 한강 피크닉(2.1km) 거리순 표시.",
                quote: "“지금 있는 곳에서 가까운 미션이 바로 나오니까 편하다. 합정 LP펍은 걸어서 가기 딱 좋네.”",
                type: "action"
            },
            {
                num: 7,
                title: "취향 태그 필터링 및 미션 선택",
                desc: "Music, Nightlife, Local Culture 태그 선택 ➔ 'Hidden Vinyl Night: 합정 LP펍 탐험' 미션 최상단 노출.",
                quote: "“음악과 로컬 문화 태그를 고르니까 내 취향에 맞는 미션만 나오네. 오늘 저녁 일정으로 딱이다.”",
                type: "action"
            },
            {
                num: 8,
                title: "미션 상세 확인 및 Start Mission",
                desc: "LP펍 분위기, 이용 예절, 영어 메뉴 및 신청곡 요청 방법, 혼잡 시간대 확인 후 시작 버튼 클릭.",
                quote: "“신청곡 요청 방법, 사진 촬영 가이드까지 알려줘서 안심된다. 그냥 가도 당황하지 않겠어.”",
                type: "action"
            }
        ]
    },
    {
        phase: "제품 / 서비스 경험",
        emotion: 2,
        emotionLabel: "🤩 몰입 · 즐거움 ➔ 😎 성취감 (+2)",
        steps: [
            {
                num: 9,
                title: "K-MARBLE 지도 연동 도보 길안내",
                desc: "추천 출구, 골목 진입 위치, 건물 외관 및 입구 사진이 함께 표시되어 헤매지 않고 이동.",
                quote: "“골목 안쪽이라 찾기 어려울 것 같았는데 건물 사진과 입구 설명까지 있어서 헤매지 않겠다.”",
                type: "navigation"
            },
            {
                num: 10,
                title: "미션 1: GPS 도착 인증 (+20 K-Coin)",
                desc: "합정 LP펍 반경 진입 시 'You've arrived!' 메세지와 함께 첫번째 도착 미션 자동 완료.",
                quote: "“도착하자마자 미션이 완료되니 진짜 게임을 하는 것 같다!”",
                type: "mission"
            },
            {
                num: 11,
                title: "합정/홍대 인디음악 로컬 스토리 카키",
                desc: "합정과 홍대의 인디음악 문화 역사, 디지털 시대 LP바의 의미, 한국 청년들의 음악 소통 방식 학습.",
                quote: "“이 지역의 인디음악 문화와 연결된 공간이구나. 알고 들어가니 더 의미 있게 느껴진다.”",
                type: "story"
            },
            {
                num: 12,
                title: "미션 2: LP 신청곡 요청하기 (+20 K-Coin)",
                desc: "제공된 영어 회화가이드('Could you play this song, please?')를 참고해 직원에게 신청곡 요청.",
                quote: "“영어 문장까지 알려줘서 직원에게 편하게 물어볼 수 있었다. 현지 문화를 직접 체험하는 기분!”",
                type: "mission"
            },
            {
                num: 13,
                title: "미션 3: 로컬 메뉴 주문하기 (+20 K-Coin)",
                desc: "추천 메뉴(한국 생맥주/하이볼, 감자튀김)와 알레르기 아이콘을 확인하고 부담 없이 주문.",
                quote: "“추천 메뉴와 가격을 미리 확인해서 편하게 주문했다.”",
                type: "mission"
            },
            {
                num: 14,
                title: "미션 4: Vinyl Moment 사진 남기기 (+40 K-Coin)",
                desc: "다른 손님 에티켓을 지키며 LP 플레이어와 펍 분위기가 담긴 인증사진 촬영 업로드.",
                quote: "“음악을 듣고 주문하고 대화까지 해보니 내가 실제 서울의 밤문화를 경험한 것 같다.”",
                type: "mission"
            },
            {
                num: 15,
                title: "4대 미션 완주 및 리워드 수령",
                desc: "축하 애니메이션과 함께 Vinyl Explorer 배지 획득 + 총 100 K-Coin 적립완료.",
                quote: "“미션을 하나씩 완료하니 성취감이 크다. 하나의 완성된 여행 경험을 한 느낌!”",
                type: "reward"
            }
        ]
    },
    {
        phase: "사용 이후 및 바이럴",
        emotion: 2,
        emotionLabel: "😍 최고 만족 · 공유하고 싶음 (+2)",
        steps: [
            {
                num: 16,
                title: "여행 기록 디지털 다이어리 저장",
                desc: "방문 날짜, 시간, 로컬 키워드, 업로드한 사진, 획득 배지가 한눈에 여행 기록으로 보관됨.",
                quote: "“오늘 경험이 하나의 여행 기록으로 남으니까 내가 서울을 얼마나 탐험했는지 한눈에 보여서 좋다.”",
                type: "archive"
            },
            {
                num: 17,
                title: "적립된 K-Coin 리워드 혜택 확인",
                desc: "합정 제휴 카페 할인, 포토부스 할인권, 망원시장 쿠폰 확인 후 모아서 굿즈 교환용 저장.",
                quote: "“미션이 단순 게임으로 끝나는 게 아니라 실제 혜택으로 이어지니까 다음 미션도 하고 싶다.”",
                type: "benefit"
            },
            {
                num: 18,
                title: "인스타그램 스토리 배지 공유",
                desc: "Vinyl Explorer 배지와 방문 기록을 인스타그램 스토리에 원클릭으로 자랑하기 공유.",
                quote: "“내가 찾은 숨은 장소를 친구들에게 보여주고 싶다. 일반 관광사진보다 훨씬 특별해보여!”",
                type: "share"
            },
            {
                num: 19,
                title: "친구 초대를 통한 바이럴 유입",
                desc: "지니의 SNS 공유를 본 스페인 친구들이 링크로 접속하여 접속 ➔ 상호 추가 코인 혜택 수령.",
                quote: "“친구들도 서울 오면 K-MARBLE로 여행하라고 강추해야겠다!”",
                type: "viral"
            },
            {
                num: 20,
                title: "다음 로컬 미션 오픈 & 즐겨찾기",
                desc: "취향 기반 '망원시장 길거리 음식 미션', '한강 피크닉 미션'이 새로 오픈되어 즐겨찾기 저장.",
                quote: "“내일은 망원시장에서 한국 길거리 음식을 먹어야지. 서울 여행이 계속 새로운 게임처럼 연결된다!”",
                type: "next"
            }
        ]
    }
];

const boardTiles = [
    { id: 0, name: "합정 LP Pub", tag: "START MISSION", icon: "🎵", color: "#ff007f", description: "📍 미션: LP 신청곡 & 한국 술 주문! (Vinyl Explorer 배지 + 100 K-Coin)" },
    { id: 1, name: "망원시장 로컬푸드", tag: "FOOD MISSION", icon: "🍢", color: "#00e676", description: "📍 미션: 고추튀김 & 닭강정 맛보고 럭키 스탬프 획득!" },
    { id: 2, name: "Golden Key", tag: "CHANCE", icon: "🔑", color: "#ffd700", description: "황금열쇠: 합정 제휴 카페 20% 할인 쿠폰!" },
    { id: 3, name: "여의도 한강 피크닉", tag: "PICNIC MISSION", icon: "🍜", color: "#00f2fe", description: "📍 미션: 감성 피크닉 매트 펴고 한강 라면 만들기!" },
    { id: 4, name: "성수 방앗간 카페", tag: "TREND MISSION", icon: "☕", color: "#8a2be2", description: "📍 미션: 방앗간 개조 카페 방문 & 독립 굿즈 획득!" },
    { id: 5, name: "Lost in Exit 9", tag: "SUBWAY QUIZ", icon: "🏝️", color: "#ff5252", description: "홍대 9번 출구 인파에 갇힘! 지하철 퀴즈로 탈출하기!" },
    { id: 6, name: "연남동 독립서점", tag: "BOOK MISSION", icon: "📚", color: "#ffb74d", description: "📍 미션: 독립출판물 구경 및 아날로그 엽서 증정받기!" },
    { id: 7, name: "이태원 숨은 루프탑", tag: "NIGHT MISSION", icon: "🍹", color: "#ff007f", description: "📍 미션: 서울 야경이 보이는 은밀한 루프탑 바 체크인!" },
    { id: 8, name: "Golden Key", tag: "CHANCE", icon: "🔑", color: "#ffd700", description: "황금열쇠: LP바 웰컴 하이볼 1+1 드링크 쿠폰!" },
    { id: 9, name: "힙지로 노가리 골목", tag: "RETRO MISSION", icon: "🍻", color: "#00e676", description: "📍 미션: 을지로 레트로 야장에서 서울 맥주 건배하기!" },
    { id: 10, name: "서촌 한옥 찻집", tag: "HERITAGE", icon: "🍵", color: "#8a2be2", description: "📍 미션: 서촌 한옥 찻집에서 대추차 & 한과 맛보기!" },
    { id: 11, name: "문래 예술창작촌", tag: "ART MISSION", icon: "🎨", color: "#00f2fe", description: "📍 미션: 철공소 골목 벽화 갤러리 인증사진 남기기!" },
    { id: 12, name: "Golden Key", tag: "CHANCE", icon: "🔑", color: "#ffd700", description: "황금열쇠: 한강 피크닉 돗자리 3시간 무료 대여권!" },
    { id: 13, name: "광장시장 빈대떡", tag: "STREET FOOD", icon: "🥞", color: "#ff5252", description: "📍 미션: 박가네 빈대떡 & 육회 미식 미션 인증!" },
    { id: 14, name: "서울숲 사슴공원", tag: "NATURE", icon: "🌳", color: "#00e676", description: "📍 미션: 서울숲 산책하고 숏폼 릴스 영상 촬영!" },
    { id: 15, name: "K-MARBLE Master", tag: "FINISH", icon: "🏆", color: "#ffd700", description: "축하합니다! 지니님은 진정한 서울 로컬 트래블 마스터입니다." }
];

let playerPosition = 0;
let visitedLandmarks = new Set([0]);

document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    render20StepsJourney();
    renderEmotionGraph();
    renderBoardGrid();
    initDiceGame();
    initActions();
});

function initTabs() {
    const tabs = document.querySelectorAll(".nav-btn");
    const panes = document.querySelectorAll(".tab-pane");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            panes.forEach(p => p.classList.remove("active"));

            tab.classList.add("active");
            const targetId = `tab-${tab.dataset.tab}`;
            document.getElementById(targetId).classList.add("active");

            if (tab.dataset.tab === "journey") {
                setTimeout(renderEmotionGraph, 50);
            }
        });
    });
}

function render20StepsJourney() {
    const container = document.getElementById("journey-steps-container");
    if (!container) return;

    container.innerHTML = journeyStages20.map(phaseGroup => {
        const stepItems = phaseGroup.steps.map(s => {
            let badgeStyle = "background: rgba(0,242,254,0.1); color: var(--accent-cyan);";
            if (s.type === "pain") badgeStyle = "background: rgba(255,82,82,0.15); color: #fca5a5;";
            if (s.type === "mission") badgeStyle = "background: rgba(138,43,226,0.2); color: #d8b4fe;";
            if (s.type === "reward") badgeStyle = "background: rgba(255,215,0,0.2); color: var(--accent-gold);";

            return `
                <div class="step-detail-card">
                    <div class="step-num-badge">STEP ${s.num}</div>
                    <div class="step-detail-body">
                        <h4>${s.title}</h4>
                        <p class="step-desc">${s.desc}</p>
                        <div class="step-quote">🗨️ ${s.quote}</div>
                    </div>
                </div>
            `;
        }).join("");

        return `
            <div class="phase-group-box glass-panel">
                <div class="phase-header">
                    <h3><i class="fa-solid fa-flag"></i> ${phaseGroup.phase}</h3>
                    <span class="phase-emotion-tag">${phaseGroup.emotionLabel}</span>
                </div>
                <div class="phase-steps-grid">
                    ${stepItems}
                </div>
            </div>
        `;
    }).join("");
}

function renderEmotionGraph() {
    const svg = document.getElementById("emotion-svg");
    const pathEl = document.getElementById("emotion-path");
    const areaEl = document.getElementById("emotion-area");
    const nodesGroup = document.getElementById("emotion-nodes");
    const wrapper = document.getElementById("svg-graph-wrapper");

    if (!svg || !pathEl || !nodesGroup || !wrapper) return;

    const width = wrapper.clientWidth || 1200;
    const height = 240;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const count = journeyStages20.length;
    const stepWidth = width / count;

    const points = journeyStages20.map((phase, idx) => {
        const x = stepWidth * idx + stepWidth / 2;
        let y = 120;
        if (phase.emotion === 2) y = 45;
        else if (phase.emotion === 1) y = 90;
        else if (phase.emotion === -1) y = 185;
        return { x, y, phase };
    });

    let pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        const cx1 = p1.x + (p2.x - p1.x) / 2;
        const cy1 = p1.y;
        const cx2 = p1.x + (p2.x - p1.x) / 2;
        const cy2 = p2.y;
        pathD += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p2.x} ${p2.y}`;
    }

    pathEl.setAttribute("d", pathD);

    const areaD = `${pathD} L ${points[points.length - 1].x} ${height - 20} L ${points[0].x} ${height - 20} Z`;
    areaEl.setAttribute("d", areaD);

    nodesGroup.innerHTML = points.map(p => {
        let color = "var(--delight-color)";
        let emoji = "😍";
        if (p.phase.emotion === 1) { emoji = "😊"; color = "var(--accent-cyan)"; }
        if (p.phase.emotion === -1) { emoji = "😕"; color = "var(--frustration-color)"; }

        return `
            <g transform="translate(${p.x}, ${p.y})">
                <circle r="18" fill="#17132b" stroke="${color}" stroke-width="3" />
                <text text-anchor="middle" dy="6" font-size="16">${emoji}</text>
                <text text-anchor="middle" dy="34" fill="#ffffff" font-size="11" font-weight="700">${p.phase.phase.split(' ')[0]}</text>
            </g>
        `;
    }).join("");
}

const gridCoords = [
    { r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 1, c: 4 }, { r: 1, c: 5 },
    { r: 2, c: 5 }, { r: 3, c: 5 }, { r: 4, c: 5 }, { r: 5, c: 5 },
    { r: 5, c: 4 }, { r: 5, c: 3 }, { r: 5, c: 2 }, { r: 5, c: 1 },
    { r: 4, c: 1 }, { r: 3, c: 1 }, { r: 2, c: 1 }
];

function renderBoardGrid() {
    const board = document.getElementById("board-grid");
    if (!board) return;

    const tiles = board.querySelectorAll(".tile");
    tiles.forEach(t => t.remove());

    boardTiles.forEach((tile, idx) => {
        const pos = gridCoords[idx];
        const tileEl = document.createElement("div");
        tileEl.className = `tile tile-${idx}`;
        tileEl.style.gridRow = pos.r;
        tileEl.style.gridColumn = pos.c;

        const isPlayerHere = playerPosition === idx;

        tileEl.innerHTML = `
            <div class="tile-header-bar" style="background: ${tile.color}"></div>
            <div class="tile-icon">${tile.icon}</div>
            <div class="tile-name">${tile.name}</div>
            <div class="tile-tag">${tile.tag}</div>
            ${isPlayerHere ? `<div class="player-token">🇪🇸</div>` : ''}
        `;

        tileEl.addEventListener("click", () => showTileModal(tile));
        board.appendChild(tileEl);
    });
}

function initDiceGame() {
    const btnRoll = document.getElementById("btn-roll-dice");
    const diceDisplay = document.getElementById("dice-visual");

    if (btnRoll) btnRoll.addEventListener("click", () => rollDice());
}

function rollDice() {
    const diceDisplay = document.getElementById("dice-visual");
    const btnRoll = document.getElementById("btn-roll-dice");

    btnRoll.disabled = true;
    diceDisplay.classList.add("rolling");

    const diceFaces = ["🎲", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

    setTimeout(() => {
        const rollValue = Math.floor(Math.random() * 6) + 1;
        diceDisplay.classList.remove("rolling");
        diceDisplay.textContent = diceFaces[rollValue];

        playerPosition = (playerPosition + rollValue) % boardTiles.length;
        visitedLandmarks.add(playerPosition);

        renderBoardGrid();

        setTimeout(() => {
            const currentTile = boardTiles[playerPosition];
            showTileModal(currentTile);
            btnRoll.disabled = false;
        }, 500);
    }, 600);
}

function showTileModal(tile) {
    const modalBody = document.getElementById("modal-body");
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 10px;">
            <div style="font-size: 48px; margin-bottom: 8px;">${tile.icon}</div>
            <span style="font-size: 11px; font-weight: 700; background: rgba(255,255,255,0.1); padding: 3px 10px; border-radius: 12px; color: ${tile.color};">${tile.tag}</span>
            <h2 style="font-size: 22px; margin-top: 8px; margin-bottom: 8px; color: #fff;">${tile.name}</h2>
            <p style="font-size: 13px; color: #cbd5e1; line-height: 1.5; margin-bottom: 16px;">${tile.description}</p>
            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 10px; text-align: left; font-size: 12px;">
                <div style="font-weight: 700; color: var(--accent-cyan); margin-bottom: 4px;"><i class="fa-solid fa-flag"></i> K-MARBLE 미션 가이드</div>
                <div style="color: #94a3b8;">GPS 자동 도착 인증 후 미션을 완료하고 뱃지 및 코인을 적립해보세요!</div>
            </div>
        </div>
    `;
    const backdrop = document.getElementById("modal-backdrop");
    if (backdrop) backdrop.classList.add("active");
}

function closeModal() {
    const backdrop = document.getElementById("modal-backdrop");
    if (backdrop) backdrop.classList.remove("active");
}

function initActions() {
    const closeBtn = document.getElementById("modal-close");
    const backdrop = document.getElementById("modal-backdrop");
    const btnExport = document.getElementById("btn-export-json");
    const btnPrint = document.getElementById("btn-print");

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
    });

    if (btnExport) {
        btnExport.addEventListener("click", () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(journeyStages20, null, 2));
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", "Genie_Hapjeong_LP_Pub_20Steps_Journey.json");
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
        });
    }

    if (btnPrint) {
        btnPrint.addEventListener("click", () => {
            window.print();
        });
    }
}
