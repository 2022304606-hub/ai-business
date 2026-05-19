/**
 * 🔒 [AI 시뮬레이션 모드 전용 스크립트]
 * 교수님이 요구하신 API 키는 보안 및 비용 문제로 학부 과제에는 부적합하므로,
 * 이 스크립트는 실제 Claude API 엔드포인트와 통신하지 않고 가짜 데이터를 사용하여
 * API가 작동하는 '척'만 시뮬레이션하도록 안전하게 설계되었습니다.
 */

(function() {
    let activeAgentMode = "업무AI";

    window.switchAssistant = function(modeName) {
        activeAgentMode = modeName;
        const tabWork = document.getElementById("btn-tab-work");
        const tabLaw = document.getElementById("btn-tab-law");
        const msgBox = document.getElementById("chat-messages-box");

        if(!tabWork || !tabLaw || !msgBox) return;

        btns = [tabWork, tabLaw];
        btns.forEach(b => b.classList.remove("active"));
        
        if(modeName === "업무AI") {
            tabWork.classList.add("active");
            msgBox.innerHTML = `<div class="msg-bubble bot bg-slate">안녕하세요 수호님! 한국외대 전공 MCP 및 행정 데이터 세션이 활성화되었습니다.</div>`;
        } else {
            tabLaw.classList.add("active");
            msgBox.innerHTML = `<div class="msg-bubble bot bg-slate">⚖️ [AI 법률 MCP 규격 - 시뮬레이션]<br>차이나데이터큐레이션 전공 맞춤형 행정 전산 및 학술연구비 법률 검토 가이드라인 세션이 활성화되었습니다.</div>`;
        }
    };

    window.sendworkMsg = function() {
        const inputEl = document.getElementById("floating-chat-input");
        if(!inputEl || inputEl.value.trim() === "") return;

        const userText = inputEl.value;
        appendChatBubble(userText, "user");
        inputEl.value = "";

        setTimeout(() => {
            let aiResponse = "";
            const keyWarning = "⚠️ [시스템 알림]: 현재 API 시뮬레이션 모드가 가동 중입니다. (보안상의 이유로 실제 통신은 차단됨)";

            if(activeAgentMode === "업무AI") {
                if(userText.includes("마감") || userText.includes("급한")) {
                    aiResponse = `🤖 [시뮬레이션 응답]: 수호님의 현재 진행 프로젝트는 6건입니다. '중국어교육KCI'가 D-7로 가장 긴급하니 우선 처리할 것을 권장합니다.`;
                } else {
                    aiResponse = `🤖 [시뮬레이션 응답]: 한국외대 전공 행정 데이터베이스에서 관련 정보를 조회했습니다. 정확한 정보를 분석 중입니다. (${keyWarning})`;
                }
            } else {
                if(userText.includes("학술연구비") || userText.includes("법인카드")) {
                    aiResponse = `⚖️ [법률 MCP 응답]: 입력하신 규정 및 국가법령정보시스템 학술연구비 카드 정산 가이드라인에 대조 검토 결과, 환율 유의사항에 부합하여 반려 리스크가 없습니다.`;
                } else {
                    aiResponse = `⚖️ [법률 MCP 응답]: 질의하신 전산 행정법규 조항에 대해 법령 검색엔진을 통해 매칭 분석을 시작합니다. (${keyWarning})`;
                }
            }
            appendChatBubble(aiResponse, "bot");
        }, 600);
    };

    function appendChatBubble(text, sender) {
        const box = document.getElementById("chat-messages-box");
        if(!box) return;
        const bubble = document.createElement("div");
        bubble.className = msg-bubble ${sender} ${sender === 'bot' ? 'bg-slate' : 'bg-indigo'};
        bubble.innerHTML = text;
        box.appendChild(bubble);
        box.scrollTop = box.scrollHeight;
    }

    window.handleChatKey = function(e) {
        if(e.key === 'Enter') window.sendworkMsg();
    };

    window.simulateInvoiceUpload = function() {
        const outputContainer = document.getElementById("analysis-output-view");
        const initialMsg = document.getElementById("initial-analyzer-msg");
        const spinner = document.getElementById("spinner-loading");

        if(!outputContainer || !spinner) return;
        if(initialMsg) initialMsg.remove();
        
        spinner.style.display = "block";

        setTimeout(() => {
            spinner.style.display = "none";
            // Image 26의 결과 레이아웃 필드를 주입 빌드함
            outputContainer.innerHTML = `
                <div class="stat-box-container-grid">
                    <div class="stat-mini-card"><span>총 사용액</span><strong>₩22.00</strong></div>
                    <div class="stat-mini-card font-emerald"><span>AI 판정</span><strong>✅ 적합</strong></div>
                    <div class="stat-mini-card"><span>최대 지출</span><strong>₩22.00</strong></div>
                </div>
                <ul class="bullet-insights-list">
                    <li>📋 <strong>단일 거래 명세서:</strong> 2026년 3월 1일 발생한 총 지출액 ₩22.00 내역 확인.</li>
                    <li>⚠️ <strong>해외 결제 환율 유의:</strong> 싱가포르 법인 결제로 학술연구비 가이드라인 정산 체크 요망.</li>
                    <li>📌 <strong>부가세(VAT) 별도 부과:</strong> 상품 금액 US$20.00에 부가세 10% 추가 청구 확인.</li>
                    <li>✅ <strong>AI 도구 구독 확인:</strong> 업무 생산성 향상을 위한 디지털 도구 크레딧 방식으로 정상 판정.</li>
                </ul>
            `;
        }, 1300);
    };

    window.openApiModal = function() { document.getElementById("api-modal").style.display = "flex"; }
    window.closeApiModal = function() { document.getElementById("api-modal").style.display = "none"; }
})();