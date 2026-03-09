const state = {
  rfq: {
    itemName: 'Vỏ hộp carton in logo',
    quantity: 50000,
    spec: 'Loại 5 lớp, in logo 2 màu',
    budget: 8000,
    delivery: 'Xưởng Đà Nẵng',
    deadline: '2026-03-20',
    payment: 'Công nợ 30 ngày',
    strategy: 'Ưu tiên NCC có lịch sử giao hàng đúng hạn. Có thể nâng trần lên 8.200đ nếu giao trước 20/3 và chốt trong hôm nay. Có thể ứng trước 50% cho NCC đạt chuẩn.'
  },
  suppliers: [
    { name: 'Bao Bì Miền Trung', score: 94, price: 8100, finalPrice: 8000, lead: 8, payment: '30 ngày', trust: 96, tags: ['ERP thân thiết', 'ISO 9001', 'Đà Nẵng'], risk: 'Thấp' },
    { name: 'Carton Hoàng Phúc', score: 91, price: 8500, finalPrice: 8200, lead: 9, payment: 'Ứng 50% / 30 ngày', trust: 92, tags: ['Có máy in flexo', 'Năng lực lớn'], risk: 'Thấp' },
    { name: 'Bao Bì Á Châu', score: 88, price: 8300, finalPrice: 8150, lead: 11, payment: '45 ngày', trust: 89, tags: ['Công nợ tốt', 'Từng giao 2025'], risk: 'Trung bình' },
    { name: 'An Phát Packaging', score: 84, price: 8400, finalPrice: 8250, lead: 12, payment: '30 ngày', trust: 85, tags: ['Miền Nam', 'Chi phí vận chuyển cao'], risk: 'Trung bình' },
    { name: 'BoxPro Việt Nam', score: 82, price: 8600, finalPrice: 8350, lead: 7, payment: 'COD 70%', trust: 80, tags: ['Giao nhanh', 'Điều khoản cứng'], risk: 'Cao' }
  ],
  messages: [
    {
      supplier: 'Bao Bì Miền Trung',
      subject: 'Re: RFQ 50.000 vỏ hộp carton 5 lớp',
      body: 'Bên anh xác nhận năng lực sản xuất 50.000 hộp. Giá ban đầu 8.300đ/hộp, giao 8 ngày kể từ lúc duyệt artwork. Thanh toán công nợ 30 ngày.',
      reply: 'Cảm ơn anh. Ngân sách mục tiêu của chúng tôi là 8.000đ/hộp. Nếu anh giữ điều khoản công nợ 30 ngày và giao trước 20/3, chúng tôi có thể chốt ngay hôm nay ở mức 8.000đ/hộp.',
      status: 'Đã chấp nhận',
      channel: 'Email + PDF báo giá'
    },
    {
      supplier: 'Carton Hoàng Phúc',
      subject: 'Báo giá hộp carton in logo',
      body: 'Giá hiện tại 8.500đ/hộp, giao hàng 10 ngày. Nếu đặt ngay trong hôm nay có thể hỗ trợ tiến độ. Cần đặt cọc 50%.',
      reply: 'Chúng tôi đang so sánh nhiều NCC. Nếu anh đồng ý mức 8.200đ/hộp, giao trong 9 ngày và vẫn giữ khả năng chốt hôm nay, chúng tôi sẵn sàng ứng trước 50% để xác nhận đơn hàng.',
      status: 'Đang thương lượng',
      channel: 'Email đàm phán'
    },
    {
      supplier: 'Bao Bì Á Châu',
      subject: 'Quotation attached.pdf',
      body: 'File PDF đính kèm đã được AI bóc tách: đơn giá 8.150đ/hộp sau chiết khấu, lead time 11 ngày, payment term 45 ngày.',
      reply: 'Phương án của anh khá phù hợp về thanh toán. Nếu có thể rút tiến độ xuống 9-10 ngày, hồ sơ sẽ được đưa vào top 3 trình duyệt.',
      status: 'Top 3 tiềm năng',
      channel: 'PDF parser'
    }
  ]
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function switchTab(id) {
  $$('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === id));
  $$('.tab').forEach(tab => tab.classList.toggle('active', tab.id === id));
}

$$('.nav-item').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
$$('.go-to').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.target)));

function formatCurrency(number) {
  return new Intl.NumberFormat('vi-VN').format(number) + 'đ';
}

function renderSuppliers() {
  const list = $('#supplierList');
  list.innerHTML = state.suppliers.map((supplier, index) => `
    <article class="supplier-card">
      <div class="supplier-head">
        <div>
          <h3>${index + 1}. ${supplier.name}</h3>
          <p>Điểm phù hợp: <strong>${supplier.score}/100</strong> · Rủi ro: <strong>${supplier.risk}</strong></p>
        </div>
        <span class="score-badge">${formatCurrency(supplier.finalPrice)}</span>
      </div>
      <div class="supplier-meta">
        <span class="chip">Lead time: ${supplier.lead} ngày</span>
        <span class="chip">Thanh toán: ${supplier.payment}</span>
        <span class="chip">Tín nhiệm: ${supplier.trust}/100</span>
        ${supplier.tags.map(tag => `<span class="chip">${tag}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

function renderStrategies() {
  const bullets = [
    `Trần ngân sách mục tiêu: ${formatCurrency(state.rfq.budget)} / đơn vị`,
    `Ưu tiên giao tại ${state.rfq.delivery} trước ${state.rfq.deadline}`,
    `Điều khoản kỳ vọng: ${state.rfq.payment}`,
    'Cho phép nhượng bộ có điều kiện nếu NCC đáp ứng tiến độ và năng lực',
    'Tự động nâng hạng NCC có lịch sử giao đúng hạn trong ERP'
  ];
  $('#strategyList').innerHTML = bullets.map(item => `<li>${item}</li>`).join('');
}

function renderMessages() {
  $('#messageList').innerHTML = state.messages.map(msg => `
    <article class="message-card">
      <div class="message-head">
        <div>
          <h3>${msg.supplier}</h3>
          <p>${msg.subject}</p>
        </div>
        <span class="chip">${msg.status}</span>
      </div>
      <div class="message-meta">
        <span class="chip">Nguồn: ${msg.channel}</span>
        <span class="chip">AI đọc hiểu: Có</span>
        <span class="chip">Phản hồi tự động: Có</span>
      </div>
      <div class="message-body">${msg.body}</div>
      <div class="message-reply"><strong>Agent 2 phản hồi:</strong><br>${msg.reply}</div>
    </article>
  `).join('');
}

function rankSuppliers() {
  state.suppliers = state.suppliers
    .map(s => ({
      ...s,
      weighted: Math.round((100 - ((s.finalPrice - 7800) / 8)) * 0.45 + (100 - s.lead * 4) * 0.2 + s.trust * 0.2 + (s.payment.includes('45') ? 96 : 85) * 0.15)
    }))
    .sort((a, b) => b.weighted - a.weighted);
  renderAnalysis();
  renderWinner();
  renderSuppliers();
}

function renderAnalysis() {
  $('#analysisTable').innerHTML = state.suppliers.map(s => `
    <tr>
      <td>${s.name}</td>
      <td>${formatCurrency(s.finalPrice)}</td>
      <td>${s.lead} ngày</td>
      <td>${s.payment}</td>
      <td>${s.trust}/100</td>
      <td><span class="score-badge">${s.weighted || s.score}</span></td>
    </tr>
  `).join('');

  $('#recommendations').innerHTML = state.suppliers.slice(0, 3).map((s, i) => `
    <article class="recommend-card">
      <div class="recommend-head">
        <div>
          <h3>Top ${i + 1} · ${s.name}</h3>
          <p>${i === 0 ? 'Khuyến nghị mạnh nhất' : 'Phương án dự phòng chất lượng'}</p>
        </div>
        <span class="score-badge">${s.weighted || s.score}</span>
      </div>
      <div class="recommend-meta">
        <span class="chip">Giá: ${formatCurrency(s.finalPrice)}</span>
        <span class="chip">Lead: ${s.lead} ngày</span>
        <span class="chip">Payment: ${s.payment}</span>
      </div>
    </article>
  `).join('');
}

function renderWinner() {
  const winner = state.suppliers[0];
  $('#winnerCard').innerHTML = `
    <div class="winner-box">
      <div class="chip">Đề xuất tốt nhất</div>
      <h3>${winner.name}</h3>
      <div class="price">${formatCurrency(winner.finalPrice)}</div>
      <div class="supplier-meta">
        <span class="chip">Lead time: ${winner.lead} ngày</span>
        <span class="chip">Thanh toán: ${winner.payment}</span>
        <span class="chip">Tín nhiệm: ${winner.trust}/100</span>
      </div>
      <p>Agent 3 đánh giá đây là NCC cân bằng tốt nhất giữa giá, tiến độ, tín nhiệm và điều khoản thanh toán.</p>
    </div>
  `;
  $('#contractPreview').textContent = `HỢP ĐỒNG NGUYÊN TẮC / PURCHASE AGREEMENT\n\nBên mua: Nhà máy của bạn\nBên bán: ${winner.name}\n\nMặt hàng: ${state.rfq.itemName}\nSố lượng: ${new Intl.NumberFormat('vi-VN').format(state.rfq.quantity)}\nQuy cách: ${state.rfq.spec}\nĐơn giá chốt: ${formatCurrency(winner.finalPrice)}\nĐịa điểm giao: ${state.rfq.delivery}\nHạn giao dự kiến: trước ${state.rfq.deadline}\nĐiều khoản thanh toán: ${winner.payment}\n\nCam kết:\n- Hai bên xác nhận chất lượng theo quy cách RFQ\n- AI procurement đã lưu toàn bộ lịch sử báo giá và đàm phán\n- Hệ thống sẵn sàng sinh PO / hợp đồng chi tiết sau khi giám đốc duyệt\n\nTrạng thái: CHỜ APPROVE.`;
}

function animateProgress() {
  let progress = 0;
  const fill = $('#sourcingProgressFill');
  const text = $('#sourcingProgressText');
  const timer = setInterval(() => {
    progress += 20;
    fill.style.width = `${progress}%`;
    text.textContent = `${progress}%`;
    if (progress >= 100) clearInterval(timer);
  }, 220);
}

function seedForm() {
  $('#itemName').value = state.rfq.itemName;
  $('#quantity').value = state.rfq.quantity;
  $('#spec').value = state.rfq.spec;
  $('#budget').value = state.rfq.budget;
  $('#delivery').value = state.rfq.delivery;
  $('#deadline').value = state.rfq.deadline;
  $('#payment').value = state.rfq.payment;
  $('#strategy').value = state.rfq.strategy;
}

$('.fill-sample').addEventListener('click', seedForm);
$('#rfqForm').addEventListener('submit', (e) => {
  e.preventDefault();
  state.rfq = {
    itemName: $('#itemName').value || state.rfq.itemName,
    quantity: Number($('#quantity').value || state.rfq.quantity),
    spec: $('#spec').value || state.rfq.spec,
    budget: Number($('#budget').value || state.rfq.budget),
    delivery: $('#delivery').value || state.rfq.delivery,
    deadline: $('#deadline').value || state.rfq.deadline,
    payment: $('#payment').value || state.rfq.payment,
    strategy: $('#strategy').value || state.rfq.strategy,
  };
  renderStrategies();
  renderWinner();
  switchTab('sourcing');
  animateProgress();
});

document.querySelector('.rank-btn').addEventListener('click', rankSuppliers);
document.querySelector('.approve-btn').addEventListener('click', () => {
  document.querySelector('.contract-preview').textContent += '\n\nĐÃ ĐƯỢC GIÁM ĐỐC PHÊ DUYỆT.\nHệ thống sẽ chuyển sang bước sinh PO, hợp đồng chi tiết và tạo tác vụ onboarding NCC.';
  alert('Đã duyệt NCC và cập nhật trạng thái hợp đồng.');
});

seedForm();
renderSuppliers();
renderStrategies();
renderMessages();
rankSuppliers();
animateProgress();
