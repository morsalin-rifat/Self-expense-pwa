// components/AuthForm.js

// Language translations are now accessed globally
// window.translations object is loaded from scripts/translations.js

function AuthForm() {
  const [lang, setLang] = React.useState("bn"); // Default language
  const [isLogin, setIsLogin] = React.useState(true);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState(""); // For signup
  const [error, setError] = React.useState("");
  const [message, setMessage] = React.useState(""); // For success messages
  const [loading, setLoading] = React.useState(false);
  
  // Access translations
  const t = window.translations ? window.translations[lang] : {};
  
  // Language Toggle
  const toggleLang = () => {
    const newLang = lang === "bn" ? "en" : "bn";
    setLang(newLang);
    // Optionally save to localStorage or Firestore if user is logged in (later)
    localStorage.setItem('appLang', newLang);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    
    try {
      if (isLogin) {
        // Login Logic
        await window.auth.signInWithEmailAndPassword(email, password);
        // Auth state listener in index.js will handle successful login
      } else {
        // Signup Logic
        const userCredential = await window.auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Update user profile with name
        await user.updateProfile({ displayName: name });
        
        // Send email verification (Free OTP Alternative)
        await user.sendEmailVerification();
        
        // Save user data to Firestore
        await window.db.collection("users").doc(user.uid).set({
          email: email,
          name: name,
          created_at: new Date(),
          currency: "BDT", // Default currency
          language: lang // Save user's preferred language
        });
        
        setMessage(t.verificationSent);
        // Log out the user so they are forced to verify email before logging in
        await window.auth.signOut();
        setIsLogin(true); // Redirect to login screen
      }
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/wrong-password') setError(t.errorPass);
      else if (err.code === 'auth/user-not-found') setError(t.errorUser);
      else if (err.code === 'auth/email-already-in-use') setError(t.errorEmail);
      else setError(err.message || t.errorGeneric);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="auth-container fade-in">
      <div className="auth-card">
        {/* Language Toggle Button */}
        <button className="lang-toggle" onClick={toggleLang}>
          {lang === "bn" ? "English" : "বাংলা"}
        </button>

        <h2>{isLogin ? t.welcome : t.createAccount}</h2>
        <p style={{marginBottom: '25px'}}>{isLogin ? t.loginSubtitle : t.signupSubtitle}</p>

        {error && <div className="error-msg">{error}</div>}
        {message && <div className="success-msg">{message}</div>}

        <form onSubmit={handleSubmit}>
          {/* Name field - only for signup */}
          {!isLogin && (
            <div className="input-group fade-in">
              <input 
                type="text" 
                className="input-field" 
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>
          )}

          <div className="input-group">
            <input 
              type="email" 
              className="input-field" 
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <input 
              type="password" 
              className="input-field" 
              placeholder={t.passPlaceholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? t.wait : (isLogin ? t.loginBtn : t.signupBtn)}
          </button>
        </form>

        <div className="toggle-text">
          {isLogin ? t.noAccount : t.haveAccount}
          <span className="toggle-link" onClick={() => {setIsLogin(!isLogin); setError(""); setMessage("");}}>
            {isLogin ? t.switchSignup : t.switchLogin}
          </span>
        </div>
      </div>
    </div>
  );
}

// Make AuthForm globally accessible
window.AuthForm = AuthForm;