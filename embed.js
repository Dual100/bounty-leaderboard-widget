/**
 * Bounty Board Leaderboard Widget - Embed Script
 *
 * Usage:
 * <script src="https://your-host.com/embed.js" data-theme="dark"></script>
 * <div id="bounty-leaderboard"></div>
 *
 * Or via iframe:
 * <iframe src="https://your-host.com/widget.html" width="400" height="600" frameborder="0"></iframe>
 */

(function() {
  const API_URL = 'https://bounty.owockibot.xyz/bounties';
  const WIDGET_ID = 'bounty-leaderboard';

  const styles = `
    .bl-widget { font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 400px; background: #1a1a24; border-radius: 12px; overflow: hidden; color: #fff; }
    .bl-header { background: linear-gradient(135deg, #00F5D4, #00D4AA); padding: 16px; text-align: center; }
    .bl-header h3 { color: #0a0a0f; margin: 0 0 4px; font-size: 16px; }
    .bl-header p { color: #333; font-size: 11px; margin: 0; }
    .bl-tabs { display: flex; background: #0a0a0f; padding: 6px; gap: 4px; }
    .bl-tab { flex: 1; padding: 8px; background: transparent; border: none; color: #888; cursor: pointer; border-radius: 6px; font-size: 12px; }
    .bl-tab:hover { background: #1a1a24; }
    .bl-tab.active { background: #00F5D4; color: #0a0a0f; }
    .bl-list { padding: 12px; }
    .bl-item { display: flex; align-items: center; padding: 10px; background: #0a0a0f; border-radius: 8px; margin-bottom: 6px; }
    .bl-rank { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; margin-right: 10px; background: #1a1a24; }
    .bl-rank.r1 { background: #FFD700; color: #000; }
    .bl-rank.r2 { background: #C0C0C0; color: #000; }
    .bl-rank.r3 { background: #CD7F32; color: #fff; }
    .bl-info { flex: 1; }
    .bl-addr { font-family: monospace; font-size: 12px; color: #00F5D4; }
    .bl-stats { font-size: 10px; color: #888; }
    .bl-earn { text-align: right; }
    .bl-amount { font-size: 14px; font-weight: 700; color: #00F5D4; }
    .bl-label { font-size: 9px; color: #888; }
    .bl-footer { text-align: center; padding: 10px; background: #0a0a0f; }
    .bl-footer a { color: #00F5D4; text-decoration: none; font-size: 11px; }
    .bl-loading { text-align: center; padding: 30px; color: #888; }
  `;

  let allBounties = [];
  let currentRange = 'all';

  function init() {
    const container = document.getElementById(WIDGET_ID);
    if (!container) return;

    // Inject styles
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);

    // Render widget structure
    container.innerHTML = `
      <div class="bl-widget">
        <div class="bl-header">
          <h3>Bounty Leaderboard</h3>
          <p>Top Hunters on owockibot</p>
        </div>
        <div class="bl-tabs">
          <button class="bl-tab active" data-range="all">All Time</button>
          <button class="bl-tab" data-range="month">Month</button>
          <button class="bl-tab" data-range="week">Week</button>
        </div>
        <div class="bl-list" id="bl-list">
          <div class="bl-loading">Loading...</div>
        </div>
        <div class="bl-footer">
          <a href="https://bounty.owockibot.xyz" target="_blank">owockibot Bounty Board</a>
        </div>
      </div>
    `;

    // Tab events
    container.querySelectorAll('.bl-tab').forEach(tab => {
      tab.addEventListener('click', function() {
        container.querySelectorAll('.bl-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        currentRange = this.dataset.range;
        render();
      });
    });

    fetchData();
    setInterval(fetchData, 300000); // Refresh every 5 min
  }

  async function fetchData() {
    try {
      const res = await fetch(API_URL);
      const bounties = await res.json();
      allBounties = bounties.filter(b => b.status === 'completed' && b.completedBy);
      render();
    } catch (e) {
      document.getElementById('bl-list').innerHTML = '<div class="bl-loading">Error loading data</div>';
    }
  }

  function render() {
    const now = Date.now();
    const ranges = { week: 7*24*60*60*1000, month: 30*24*60*60*1000 };

    let filtered = allBounties;
    if (currentRange !== 'all') {
      const cutoff = now - ranges[currentRange];
      filtered = allBounties.filter(b => (b.completedAt || b.updatedAt) >= cutoff);
    }

    const earners = {};
    filtered.forEach(b => {
      if (!earners[b.completedBy]) earners[b.completedBy] = { addr: b.completedBy, earn: 0, count: 0 };
      earners[b.completedBy].earn += parseInt(b.reward || '0') / 1000000;
      earners[b.completedBy].count++;
    });

    const sorted = Object.values(earners).sort((a, b) => b.earn - a.earn).slice(0, 10);
    const list = document.getElementById('bl-list');

    if (sorted.length === 0) {
      list.innerHTML = '<div class="bl-loading">No data for this period</div>';
      return;
    }

    list.innerHTML = sorted.map((e, i) => `
      <div class="bl-item">
        <div class="bl-rank ${i < 3 ? 'r'+(i+1) : ''}">${i+1}</div>
        <div class="bl-info">
          <div class="bl-addr">${e.addr.slice(0,6)}...${e.addr.slice(-4)}</div>
          <div class="bl-stats">${e.count} bounties</div>
        </div>
        <div class="bl-earn">
          <div class="bl-amount">$${e.earn.toFixed(2)}</div>
          <div class="bl-label">USDC</div>
        </div>
      </div>
    `).join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
