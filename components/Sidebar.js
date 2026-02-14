// components/Sidebar.js

function Sidebar({ isOpen, onClose, onLogout, currentLang, onToggleLang, onNavigate }) {
  const t = window.translations[currentLang];
  
  // Dummy navigation items (we'll implement real navigation later)
  const navItems = [
    { id: 'dashboard', name: t.dashboard, icon: '🏠' }, // Using emojis for icons for simplicity in Spck
    { id: 'transactions', name: t.transactions, icon: '💸' },
    { id: 'reports', name: t.reports, icon: '📈' },
    { id: 'categories', name: t.categories, icon: '🏷️' },
    // { id: 'settings', name: t.settings, icon: '⚙️' }, // Language toggle inside sidebar
  ];
  
  return (
    <>
      {/* Overlay to close sidebar by clicking outside */}
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>

      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">দৈনিক খরচ</div>
        </div>
        <ul className="sidebar-nav-list">
          {navItems.map(item => (
            <li key={item.id} className="sidebar-nav-item" onClick={() => onNavigate(item.id)}>
              <span className="icon">{item.icon}</span>
              {item.name}
            </li>
          ))}
          <li className="sidebar-nav-item" onClick={() => onNavigate('settings')}>
              <span className="icon">⚙️</span>
              {t.settings}
            </li>
        </ul>
        <div className="sidebar-lang-toggle">
          <button onClick={onToggleLang}>
            {currentLang === "bn" ? "English" : "বাংলা"}
          </button>
        </div>
        <button className="sidebar-logout-btn" onClick={onLogout}>
          {t.logout}
        </button>
      </div>
    </>
  );
}