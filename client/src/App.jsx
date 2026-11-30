import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Bot, GraduationCap, Search, ShieldCheck, Sparkles, X, Send, CalendarDays, FileText, ExternalLink, SlidersHorizontal } from "lucide-react";
import api from "./api";

const money = (value) => value == null ? "Not specified" : `₹${Number(value).toLocaleString("en-IN")}`;

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm Scholarship Sathi. Ask me about finding scholarships, eligibility criteria or application documents. I use the scholarship information available in this demo." }
  ]);

  async function send(text = input) {
    const question = text.trim();
    if (!question || busy) return;
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setInput("");
    setBusy(true);
    try {
      const { data } = await api.post("/chat", { message: question });
      setMessages((prev) => [...prev, { role: "assistant", content: data.answer }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "assistant", content: error.response?.data?.message || "I couldn't connect to the assistant. Check that the backend is running and configured." }]);
    } finally {
      setBusy(false);
    }
  }

  return <>
    <button className="chat-launcher" onClick={() => setOpen(true)} aria-label="Open Scholarship Sathi assistant">
      <Bot size={22} /><span>Ask Sathi</span>
    </button>
    {open && <section className="chat-panel" aria-label="Scholarship assistant">
      <header className="chat-head"><div className="bot-avatar"><Sparkles size={18}/></div><div><strong>Scholarship Sathi</strong><small>AI scholarship assistant</small></div><button className="icon-button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={20}/></button></header>
      <div className="chat-messages">
        {messages.map((m, i) => <div key={i} className={`bubble ${m.role}`}>{m.content}</div>)}
        {busy && <div className="bubble assistant typing">Sathi is thinking…</div>}
      </div>
      <div className="suggestions">
        {["What documents are usually needed?", "How does eligibility matching work?"].map((q) => <button key={q} onClick={() => send(q)} disabled={busy}>{q}</button>)}
      </div>
      <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a scholarship question…" aria-label="Your question"/>
        <button disabled={busy || !input.trim()} aria-label="Send message"><Send size={18}/></button>
      </form>
    </section>}
  </>;
}

function ScholarshipCard({ item }) {
  return <article className="scholarship-card">
    <div className="card-top"><span className="tag">{item.educationLevels?.[0] || "Scholarship"}</span><span className="provider">{item.provider}</span></div>
    <h3>{item.name}</h3><p>{item.description}</p>
    <div className="card-facts"><span><GraduationCap size={15}/> {item.minimumPercentage == null ? "No minimum % listed" : `${item.minimumPercentage}% minimum`}</span><span><CalendarDays size={15}/> {item.deadline ? new Date(item.deadline).toLocaleDateString("en-IN") : "Deadline not listed"}</span></div>
    <div className="card-bottom"><span className="benefit">{item.benefits}</span>{item.officialUrl && <a href={item.officialUrl} target="_blank" rel="noreferrer">Official source <ExternalLink size={14}/></a>}</div>
  </article>;
}

function Eligibility() {
  const [form, setForm] = useState({ educationLevel: "Undergraduate", state: "Karnataka", percentage: "75", familyIncome: "200000", category: "" });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function check(e) {
    e.preventDefault(); setLoading(true); setError(""); setResults(null);
    try {
      const { data } = await api.post("/scholarships/check-eligibility", { ...form, percentage: Number(form.percentage), familyIncome: Number(form.familyIncome) });
      setResults(data);
    } catch (err) { setError(err.response?.data?.message || "Could not check eligibility. Is the server running?"); }
    finally { setLoading(false); }
  }

  return <section className="eligibility-section" id="eligibility">
    <div className="section-copy"><span className="eyebrow">A helpful first check</span><h2>Find scholarships that may fit your profile.</h2><p>Enter a few details to compare your profile with the criteria in our sample database.</p></div>
    <form className="eligibility-form" onSubmit={check}>
      <label>Education level<select value={form.educationLevel} onChange={e => setForm({...form, educationLevel:e.target.value})}><option>Undergraduate</option><option>Postgraduate</option><option>School</option><option>Doctoral</option></select></label>
      <label>State<input value={form.state} onChange={e => setForm({...form, state:e.target.value})} placeholder="e.g. Karnataka" required/></label>
      <label>Academic percentage<input type="number" min="0" max="100" step="0.01" value={form.percentage} onChange={e => setForm({...form, percentage:e.target.value})} required/></label>
      <label>Annual family income (₹)<input type="number" min="0" value={form.familyIncome} onChange={e => setForm({...form, familyIncome:e.target.value})} required/></label>
      <button className="primary-button" disabled={loading}>{loading ? "Checking…" : "Check my matches"} <ArrowRight size={17}/></button>
      {error && <p className="error-text">{error}</p>}
      {results && <div className="match-results"><strong>{results.results.filter(r => r.likelyMatch).length} preliminary match(es) found</strong>{results.results.length === 0 ? <p>No records matched the education level and state filters in this demo.</p> : results.results.map(r => <div className="match-row" key={r.scholarship._id}><b>{r.scholarship.name}</b><span className={r.likelyMatch ? "match" : "no-match"}>{r.likelyMatch ? "Likely match" : "Criteria not all met"}</span><small>{r.checks.filter(c=>!c.passed).map(c=>c.label).join(", ") || "All stored criteria matched"}</small></div>)}<small className="disclaimer">{results.disclaimer}</small></div>}
    </form>
  </section>;
}

export default function App() {
  const [scholarships, setScholarships] = useState([]);
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const [state, setState] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    api.get("/scholarships", { params: { search, educationLevel: level, state } })
      .then(({data}) => { if (active) setScholarships(data.scholarships); })
      .catch(() => { if (active) setError("Unable to load scholarships. Start the backend and check your MongoDB connection. Then seed the sample records."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [search, level, state]);

  const countText = useMemo(() => `${scholarships.length} ${scholarships.length === 1 ? "opportunity" : "opportunities"}`, [scholarships]);

  return <div className="app-shell">
    <nav className="navbar"><a className="brand" href="#"><span className="brand-mark"><GraduationCap size={22}/></span> scholarship<span>sathi</span></a><div className="nav-links"><a href="#scholarships">Explore</a><a href="#eligibility">Eligibility check</a><a href="#about">About</a></div><a className="nav-cta" href="#scholarships">Find scholarships <ArrowRight size={15}/></a></nav>
    <main>
      <section className="hero">
        <div className="hero-content"><span className="eyebrow"><Sparkles size={14}/> Your next opportunity starts here</span><h1>Make education dreams<br/><em>easier to reach.</em></h1><p>Discover scholarship opportunities, understand eligibility and get clear answers — all in one student-friendly place.</p><div className="hero-actions"><a className="primary-button" href="#scholarships">Explore scholarships <ArrowRight size={17}/></a><a className="text-link" href="#eligibility">Check my eligibility</a></div><div className="trust-note"><ShieldCheck size={16}/> Clear information. Official sources. Student-first guidance.</div></div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-card"><div className="hero-card-icon"><BookOpen size={27}/></div><span className="mini-label">YOUR FUTURE, SUPPORTED</span><h3>Find the support<br/>you deserve.</h3><div className="progress-line"><span></span></div><small>Explore · Understand · Apply</small></div><div className="floating-note"><span>✦</span> One step closer to your goals</div></div>
      </section>

      <section className="stats-strip"><div><strong>Discover</strong><span>Opportunities in one place</span></div><div><strong>Understand</strong><span>Eligibility in simple language</span></div><div><strong>Get guidance</strong><span>Ask Sathi anytime</span></div></section>

      <section className="listing-section" id="scholarships">
        <div className="section-heading"><div><span className="eyebrow">Explore opportunities</span><h2>Scholarships for your journey</h2><p>Search and explore the opportunities available in our directory.</p></div><span className="result-count">{countText}</span></div>
        <div className="filters"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by scholarship, provider or keyword…"/></div><div className="select-wrap"><SlidersHorizontal size={16}/><select value={level} onChange={e=>setLevel(e.target.value)}><option value="">All education levels</option><option>School</option><option>Undergraduate</option><option>Postgraduate</option><option>Doctoral</option></select></div><div className="select-wrap"><select value={state} onChange={e=>setState(e.target.value)}><option value="">All states</option><option>Karnataka</option><option>Tamil Nadu</option><option>Maharashtra</option></select></div></div>
        {loading ? <div className="empty-state">Loading scholarships…</div> : error ? <div className="empty-state error-text">{error}</div> : scholarships.length ? <div className="scholarship-grid">{scholarships.map(item=><ScholarshipCard key={item._id} item={item}/>)}</div> : <div className="empty-state">No scholarships found. Try changing your search or filters.</div>}
      </section>

      <Eligibility/>

      <section className="how-section" id="about"><div><span className="eyebrow">Simple by design</span><h2>From searching to applying,<br/>one step at a time.</h2></div><div className="steps"><article><span>01</span><h3>Explore</h3><p>Browse scholarship information and filter opportunities.</p></article><article><span>02</span><h3>Check</h3><p>Compare your profile against the criteria stored in the directory.</p></article><article><span>03</span><h3>Ask Sathi</h3><p>Get plain-language explanations grounded in available records.</p></article></div></section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark"><GraduationCap size={20}/></span> scholarship<span>sathi</span></a><p>Built to make scholarship information easier to discover.</p><small>Student project prototype · Always verify details with the official scholarship authority.</small></footer>
    <Chatbot/>
  </div>;
}
