// components/Dashboard.js

// Chart.js লোড করার জন্য এটি index.html এ যোগ করা হয়েছে।
// এখানে আমরা একটি ডামি চার্ট ব্যবহার করব।
function DummyChart({ title, currentLang }) {
  const t = window.translations[currentLang];
  return (
    <div className="chart-container fade-in">
      <p style={{color: 'var(--text-muted)'}}>{t.loadingChart || 'চার্ট লোড হচ্ছে...'}</p>
      {/* <canvas id="spendingChart"></canvas> */}
    </div>
  );
}

// Dummy Transaction Item
function TransactionItem({ icon, category, date, amount, isIncome, currentLang }) {
  const t = window.translations[currentLang];
  const formattedAmount = `${currentLang === 'bn' ? '৳' : '৳'} ${amount.toLocaleString(currentLang === 'bn' ? 'bn-BD' : 'en-US')}`;
  const displayDate = new Date(date).toLocaleDateString(currentLang === 'bn' ? 'bn-BD' : 'en-US', { day: 'numeric', month: 'short' });
  
  return (
    <div className="transaction-item fade-in">
      <div className="transaction-icon" style={{backgroundColor: isIncome ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}}>
        {icon}
      </div>
      <div className="transaction-details">
        <div className="transaction-category">{category}</div>
        <div className="transaction-date">{displayDate}</div>
      </div>
      <div className={`transaction-amount ${isIncome ? 'income' : ''}`}>
        {formattedAmount}
      </div>
    </div>
  );
}


function Dashboard({ onAddExpenseClick, currentLang, onToggleLang, onOpenSidebar }) {
  const t = window.translations[currentLang];
  
  // Dummy Data for demonstration
  const dummyFinancialData = {
    totalBalance: 50000,
    monthlyIncome: 30000,
    monthlyExpense: 15000,
    remainingBudget: 15000,
  };
  
  // Ensure these exist in translations.js
  const dummyTransactions = [
    { id: 't1', icon: '🍔', category: t.food || 'খাবার', date: '2024-02-13', amount: 350, isIncome: false },
    { id: 't2', icon: '🚌', category: t.transport || 'যাতায়াত', date: '2024-02-12', amount: 120, isIncome: false },
    { id: 't3', icon: '💰', category: t.salary || 'বেতন', date: '2024-02-10', amount: 20000, isIncome: true },
    { id: 't4', icon: '💡', category: t.bills || 'বিল', date: '2024-02-10', amount: 800, isIncome: false },
    { id: 't5', icon: '🛒', category: t.groceries || 'বাজার', date: '2024-02-09', amount: 1500, isIncome: false },
  ];
  
  // Function to format currency
  const formatCurrency = (amount) => {
    return `${currentLang === 'bn' ? '৳' : '৳'} ${amount.toLocaleString(currentLang === 'bn' ? 'bn-BD' : 'en-US')}`;
  };
  
  return (
    <div className="dashboard-layout">
      {/* Main Content */}
      <div className="dashboard-main-content">
        <div className="dashboard-header">
          <button className="hamburger-menu" onClick={onOpenSidebar}>☰</button>
          <h1 className="dashboard-title">{t.dashboardTitle || 'ড্যাশবোর্ড'}</h1>
          {/* Language toggle for smaller screens or just leave in sidebar */}
          <button className="lang-toggle" onClick={onToggleLang} style={{position: 'static', marginRight: '0'}}>
            {currentLang === "bn" ? "Eng" : "বাং"}
          </button>
        </div>

        {/* Financial Cards Grid */}
        <div className="financial-cards-grid">
          <div className="card fade-in">
            <div className="card-icon">💰</div>
            <div className="card-title">{t.totalBalance || 'মোট ব্যালেন্স'}</div>
            <div className="card-value">{formatCurrency(dummyFinancialData.totalBalance)}</div>
          </div>
          <div className="card fade-in">
            <div className="card-icon">⬆️</div>
            <div className="card-title">{t.monthlyIncome || 'মাসিক আয়'}</div>
            <div className="card-value">{formatCurrency(dummyFinancialData.monthlyIncome)}</div>
          </div>
          <div className="card fade-in">
            <div className="card-icon">⬇️</div>
            <div className="card-title">{t.monthlyExpense || 'মাসিক খরচ'}</div>
            <div className="card-value">{formatCurrency(dummyFinancialData.monthlyExpense)}</div>
          </div>
          <div className="card fade-in">
            <div className="card-icon">🎯</div>
            <div className="card-title">{t.remainingBudget || 'বাকি বাজেট'}</div>
            <div className="card-value">{formatCurrency(dummyFinancialData.remainingBudget)}</div>
          </div>
        </div>

        {/* Recent Transactions */}
        <h2 className="section-header fade-in">{t.recentTransactions || 'সাম্প্রতিক লেনদেন'}</h2>
        <div className="transaction-list">
          {dummyTransactions.map(transaction => (
            <TransactionItem key={transaction.id} {...transaction} currentLang={currentLang} />
          ))}
        </div>

        {/* Spending Breakdown Chart */}
        <h2 className="section-header fade-in">{t.spendingBreakdown || 'খরচের বিশ্লেষণ'}</h2>
        <DummyChart title={t.spendingBreakdown} currentLang={currentLang} />
      </div>

      {/* Floating Action Button */}
      <button className="fab-button" onClick={onAddExpenseClick}>
        +
      </button>
    </div>
  );
}

// Make Dashboard globally accessible
window.Dashboard = Dashboard;