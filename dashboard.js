// 이전 대화의 dashboard.js 내용을 그대로 복사해서 붙여넣으세요.
// 그 다음 renderKpiTrendChart 함수를 아래 내용으로 '교체' 하세요!

function renderKpiTrendChart() {
    const ctx = document.getElementById('kpiTrendChart');
    if(!ctx) return;
    
    // 차트 인스턴스가 이미 있다면 지우기 (오류 방지)
    const existingChart = Chart.getChart(ctx);
    if(existingChart) existingChart.destroy();

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['월', '화', '수', '목', '금'],
            datasets: [{
                data: [75, 88, 82, 92, 95],
                borderColor: '#6366f1', // Indigo로 변경
                backgroundColor: 'rgba(99, 102, 241, 0.1)', // Indigo 투명하게
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { min: 60, max: 100, grid: { color: '#e2e8f0' } }, // 격자 색상 밝게
                x: { grid: { display: false } }
            }
        }
    });
}