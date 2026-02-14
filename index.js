// index.js

function App() {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [lang, setLang] = React.useState("bn"); // App's main language state
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false); // Sidebar state
  const [currentPage, setCurrentPage] = React.useState("dashboard"); // For basic routing
  
  // Access translations
  const t = window.translations ? window.translations[lang] : {};
  
  // Load user's preferred language from Firestore or localStorage
  React.useEffect(() => {
    const storedLang = localStorage.getItem('appLang');
    if (storedLang) {
      setLang(storedLang);
    }
  }, []);
  
  // Auth State Listener
  React.useEffect(() => {
    const unsubscribe = window.auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        // Fetch user's language preference from Firestore
        const userDoc = await window.db.collection("users").doc(currentUser.uid).get();
        if (userDoc.exists) {
          const userData = userDoc.data();
          if (userData.language) {
            setLang(userData.language);
            localStorage.setItem('appLang', userData.language); // Save to localStorage
          }
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
  
  // Update localStorage when language changes
  React.useEffect(() => {
    localStorage.setItem('appLang', lang);
  }, [lang]);
  
  
  // Resend verification email
  const resendVerification = () => {
    if (user) {
      user.sendEmailVerification()
        .then(() => alert(t.verificationSent))
        .catch((err) => alert("Error: " + err.message));
    }
  };
  
  // Language Toggle function
  const handleToggleLang = () => {
    const newLang = lang === "bn" ? "en" : "bn";
    setLang(newLang);
    // Optionally save to Firestore if user is logged in
    if (user && user.emailVerified) {
      window.db.collection("users").doc(user.uid).update({ language: newLang }).catch(console.error);
    }
  };
  
  // Handle Sidebar navigation
  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
    setIsSidebarOpen(false); // Close sidebar after navigation
  };
  
  // Main Loading State
  if (loading) {
    return <div style={{color: 'var(--text-muted)', textAlign: 'center'}}>{t.appLoading}</div>;
  }
  
  // --- RENDERING LOGIC ---
  
  // 1. No user -> Show AuthForm
  if (!user) {
    // Access AuthForm from global scope
    return React.createElement(window.AuthForm, null);
  }
  
  // 2. User exists but email not verified -> Show verification message
  if (!user.emailVerified) {
    return (
      <div className="auth-container fade-in">
        <div className="auth-card" style={{textAlign: 'center'}}>
          <div style={{fontSize: '50px', marginBottom: '10px'}}>📩</div>
          <h2 style={{color: 'var(--warning)'}}>{t.emailVerificationNeeded}</h2>
          
          <p>{t.hello} <b>{user.displayName || "ব্যবহারকারী"}</b>!</p>
          <p style={{lineHeight: '1.6', color: 'var(--text-muted)'}}>
            {t.verifyEmailSubtitle}
          </p>

          <div className="error-msg" style={{borderColor: 'var(--warning)', color: 'var(--warning)', background: 'rgba(245, 158, 11, 0.1)'}}>
            ⚠️ {t.checkSpam.replace('{email}', user.email)}
          </div>
          
          <button className="submit-btn" onClick={() => window.location.reload()} style={{marginTop: '10px', background: 'var(--accent)'}}>
            {t.verifiedRefresh}
          </button>
          
          <button className="submit-btn" onClick={resendVerification} style={{marginTop: '10px', background: 'transparent', border: '1px solid var(--border)'}}>
            {t.resendLink}
          </button>

          <p className="toggle-link" onClick={() => window.auth.signOut()} style={{marginTop: '20px', display: 'block'}}>
            {t.loginWithOther}
          </p>
        </div>
      </div>
    );
  }
  
  // 3. User is verified -> Show Main App Layout (Dashboard + Sidebar)
  return (
    <div className="app-container"> {/* This div needs to manage layout if sidebar pushes content */}
      {/* Access Sidebar from global scope */}
      {React.createElement(window.Sidebar, {
        isOpen: isSidebarOpen,
        onClose: () => setIsSidebarOpen(false),
        onLogout: () => window.auth.signOut(),
        currentLang: lang,
        onToggleLang: handleToggleLang,
        onNavigate: handleNavigate
      })}
      
      {/* Conditionally render pages based on currentPage state */}
      {currentPage === 'dashboard' && (
        // Access Dashboard from global scope
        React.createElement(window.Dashboard, {
          onAddExpenseClick: () => console.log("Open Add Expense Form"), // Will implement later
          currentLang: lang,
          onToggleLang: handleToggleLang,
          onOpenSidebar: () => setIsSidebarOpen(true)
        })
      )}
      {/* Other pages like Transactions, Reports will be rendered here */}
      {currentPage === 'settings' && (
        <div className="dashboard-main-content">
          <div className="dashboard-header">
            <button className="hamburger-menu" onClick={() => setIsSidebarOpen(true)}>☰</button>
            <h1 className="dashboard-title">{t.settings}</h1>
            <button className="lang-toggle" onClick={handleToggleLang} style={{position: 'static', marginRight: '0'}}>
              {lang === "bn" ? "Eng" : "বাং"}
            </button>
          </div>
          <div className="auth-card fade-in" style={{textAlign: 'center'}}>
            <h3>সেটিংস পেইজ</h3>
            <p>অন্যান্য সেটিংস এখানে আসবে।</p>
            <button className="submit-btn" onClick={() => handleNavigate('dashboard')}>
              ড্যাশবোর্ডে ফিরে যান
            </button>
          </div>
        </div>
      )}

      {/* Add Expense Form (will be a modal/bottom sheet, not a full page) */}
      {/* React.createElement(window.AddExpenseForm, null) */}
    </div>
  );
}

ReactDOM.render(React.createElement(App, null), document.getElementById('root'));