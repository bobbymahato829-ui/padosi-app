import React, { useState, useMemo } from "react";
import {
  Search, MapPin, Star, ThumbsUp, MessageCircle, Phone, Shield,
  Wrench, Zap, Droplets, Sparkles, BookOpen, Scissors, Car, Leaf,
  Plus, X, ChevronRight, BadgeCheck, TrendingUp, Filter
} from "lucide-react";

// ---- Mock data: a believable Indian neighbourhood ----
const NEIGHBOURHOOD = "Bokaro, Jharkhand";

const CATEGORIES = [
  { id: "plumber", label: "Plumber", icon: Droplets, hi: "नल" },
  { id: "electrician", label: "Electrician", icon: Zap, hi: "बिजली" },
  { id: "carpenter", label: "Carpenter", icon: Wrench, hi: "बढ़ई" },
  { id: "maid", label: "House Help", icon: Sparkles, hi: "घरेलू" },
  { id: "tutor", label: "Tuition", icon: BookOpen, hi: "ट्यूशन" },
  { id: "salon", label: "Salon", icon: Scissors, hi: "सैलून" },
  { id: "driver", label: "Driver", icon: Car, hi: "ड्राइवर" },
  { id: "gardener", label: "Gardener", icon: Leaf, hi: "माली" },
];

const SEED = [
  {
    id: 1, cat: "plumber", name: "Ramesh Kumar", trade: "Plumbing & fittings",
    rec: 47, verified: true, distance: "0.4 km", phone: "98xxxx2210",
    by: "Priya M.", note: "Fixed our overhead tank leak in 30 mins. Charged fairly, ₹400. Comes on time which is rare!",
    tags: ["On time", "Fair price"], helpful: 23, replies: 5,
  },
  {
    id: 2, cat: "electrician", name: "Saleem Bhai", trade: "Wiring & appliance repair",
    rec: 62, verified: true, distance: "0.7 km", phone: "97xxxx8841",
    by: "Anand R.", note: "Sorted out a tripping MCB issue the whole building had. Very knowledgeable, explains what's wrong.",
    tags: ["Reliable", "Explains well"], helpful: 41, replies: 9,
  },
  {
    id: 3, cat: "maid", name: "Lakshmi", trade: "Cooking & cleaning",
    rec: 38, verified: false, distance: "0.3 km", phone: "Ask in chat",
    by: "Sneha K.", note: "Excellent South Indian cooking, very honest and hardworking. Looking after my elderly mother too. Highly recommend.",
    tags: ["Trustworthy", "Good cooking"], helpful: 29, replies: 12,
  },
  {
    id: 4, cat: "tutor", name: "Deepa Ma'am", trade: "Maths & Science (6-10)",
    rec: 54, verified: true, distance: "1.1 km", phone: "99xxxx5567",
    by: "Vikram S.", note: "My son went from 60% to 88% in maths. Patient with kids and uses NCERT + extra practice. Worth every rupee.",
    tags: ["Patient", "Results"], helpful: 36, replies: 7,
  },
  {
    id: 5, cat: "carpenter", name: "Joseph & Sons", trade: "Custom furniture & repair",
    rec: 29, verified: true, distance: "1.4 km", phone: "98xxxx3092",
    by: "Meera D.", note: "Made a beautiful study table to our exact measurements. Slightly pricey but the finish is top class.",
    tags: ["Quality work", "Custom"], helpful: 18, replies: 3,
  },
  {
    id: 6, cat: "salon", name: "Glow Home Salon", trade: "At-home beauty services",
    rec: 33, verified: false, distance: "0.9 km", phone: "96xxxx1124",
    by: "Fatima Z.", note: "Books home appointments via WhatsApp. Hygienic, brings own tools. Great for festival rush when parlours are packed.",
    tags: ["At-home", "Hygienic"], helpful: 21, replies: 6,
  },
];

const FEELINGS = ["#0B6E4F", "#F2A65A", "#E4572E", "#3A86FF", "#8338EC"];

export default function Padosi() {
  const [posts, setPosts] = useState(SEED);
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [helpfulSet, setHelpfulSet] = useState(new Set());
  const [showAsk, setShowAsk] = useState(false);
  const [sort, setSort] = useState("recommended");

  const visible = useMemo(() => {
    let list = posts.filter((p) => {
      const matchCat = activeCat === "all" || p.cat === activeCat;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.trade.toLowerCase().includes(q) ||
        p.note.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
    if (sort === "recommended") list = [...list].sort((a, b) => b.rec - a.rec);
    if (sort === "nearest")
      list = [...list].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    if (sort === "helpful")
      list = [...list].sort((a, b) => helpfulCount(b) - helpfulCount(a));
    return list;
  }, [posts, activeCat, query, sort, helpfulSet]);

  function helpfulCount(p) {
    return p.helpful + (helpfulSet.has(p.id) ? 1 : 0);
  }

  function toggleHelpful(id) {
    setHelpfulSet((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const catMeta = (id) => CATEGORIES.find((c) => c.id === id);

  return (
    <div style={styles.shell}>
      <style>{css}</style>

      {/* Top bar */}
      <header style={styles.header}>
        <div style={styles.brandRow}>
          <div style={styles.logo}>
            <span style={styles.logoMark}>प</span>
          </div>
          <div>
            <div style={styles.brand}>Padosi</div>
            <div style={styles.loc}>
              <MapPin size={11} strokeWidth={2.5} />
              {NEIGHBOURHOOD}
            </div>
          </div>
          <button style={styles.askBtn} onClick={() => setShowAsk(true)}>
            <Plus size={16} strokeWidth={3} /> Recommend
          </button>
        </div>

        <div style={styles.searchWrap}>
          <Search size={16} color="#7a7268" strokeWidth={2.5} />
          <input
            style={styles.search}
            placeholder="Search a plumber, tutor, maid…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <X size={16} color="#7a7268" style={{ cursor: "pointer" }} onClick={() => setQuery("")} />
          )}
        </div>
      </header>

      {/* Category rail */}
      <div className="rail" style={styles.rail}>
        <button
          className="chip"
          style={{ ...styles.chip, ...(activeCat === "all" ? styles.chipOn : {}) }}
          onClick={() => setActiveCat("all")}
        >
          All
        </button>
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          const on = activeCat === c.id;
          return (
            <button
              key={c.id}
              className="chip"
              style={{ ...styles.chip, ...(on ? styles.chipOn : {}) }}
              onClick={() => setActiveCat(on ? "all" : c.id)}
            >
              <Icon size={14} strokeWidth={2.5} />
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Sort + count */}
      <div style={styles.subBar}>
        <span style={styles.count}>
          {visible.length} {visible.length === 1 ? "recommendation" : "recommendations"} from neighbours
        </span>
        <div style={styles.sortWrap}>
          <Filter size={12} strokeWidth={2.5} color="#7a7268" />
          {["recommended", "nearest", "helpful"].map((s) => (
            <button
              key={s}
              style={{ ...styles.sortBtn, ...(sort === s ? styles.sortOn : {}) }}
              onClick={() => setSort(s)}
            >
              {s[0].toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <main style={styles.feed}>
        {visible.length === 0 && (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>🔍</div>
            <div style={styles.emptyTitle}>No neighbour has recommended this yet</div>
            <div style={styles.emptySub}>
              Be the first — tap Recommend to add someone you trust.
            </div>
          </div>
        )}

        {visible.map((p, i) => {
          const meta = catMeta(p.cat);
          const Icon = meta?.icon || Wrench;
          const colour = FEELINGS[i % FEELINGS.length];
          const isHelpful = helpfulSet.has(p.id);
          return (
            <article key={p.id} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={{ ...styles.avatar, background: colour }}>
                  <Icon size={20} color="#fff" strokeWidth={2.5} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={styles.nameRow}>
                    <span style={styles.name}>{p.name}</span>
                    {p.verified && (
                      <span style={styles.verified} title="Verified by 3+ neighbours">
                        <BadgeCheck size={14} strokeWidth={2.5} /> Verified
                      </span>
                    )}
                  </div>
                  <div style={styles.trade}>{p.trade}</div>
                </div>
                <div style={styles.recBadge}>
                  <TrendingUp size={12} strokeWidth={3} />
                  {p.rec}
                </div>
              </div>

              <div style={styles.quote}>
                <span style={styles.quoteMark}>"</span>
                {p.note}
              </div>

              <div style={styles.tagRow}>
                {p.tags.map((t) => (
                  <span key={t} style={styles.tag}>{t}</span>
                ))}
                <span style={styles.dist}>
                  <MapPin size={10} strokeWidth={2.5} /> {p.distance}
                </span>
              </div>

              <div style={styles.metaRow}>
                <span style={styles.by}>Recommended by {p.by}</span>
              </div>

              <div style={styles.actions}>
                <button
                  style={{ ...styles.action, ...(isHelpful ? styles.actionOn : {}) }}
                  onClick={() => toggleHelpful(p.id)}
                >
                  <ThumbsUp size={15} strokeWidth={2.5} fill={isHelpful ? "#0B6E4F" : "none"} />
                  Helpful · {helpfulCount(p)}
                </button>
                <button style={styles.action}>
                  <MessageCircle size={15} strokeWidth={2.5} />
                  {p.replies}
                </button>
                <button style={styles.contactBtn}>
                  <Phone size={14} strokeWidth={2.5} />
                  {p.phone}
                </button>
              </div>
            </article>
          );
        })}
      </main>

      <div style={styles.footNote}>
        <Shield size={12} strokeWidth={2.5} /> Recommendations come from verified neighbours in {NEIGHBOURHOOD.split(",")[0]}. Prototype — numbers are sample data.
      </div>

      {showAsk && (
        <AskModal
          onClose={() => setShowAsk(false)}
          onAdd={(post) => {
            setPosts((prev) => [{ ...post, id: Date.now() }, ...prev]);
            setShowAsk(false);
            setActiveCat("all");
          }}
        />
      )}
    </div>
  );
}

function AskModal({ onClose, onAdd }) {
  const [cat, setCat] = useState("plumber");
  const [name, setName] = useState("");
  const [trade, setTrade] = useState("");
  const [note, setNote] = useState("");
  const valid = name.trim() && note.trim().length > 10;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHead}>
          <div>
            <div style={styles.modalTitle}>Recommend someone</div>
            <div style={styles.modalSub}>Help a neighbour find someone you trust</div>
          </div>
          <button style={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <label style={styles.field}>
          <span style={styles.label}>Service</span>
          <div style={styles.catGrid}>
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              const on = cat === c.id;
              return (
                <button
                  key={c.id}
                  style={{ ...styles.catPick, ...(on ? styles.catPickOn : {}) }}
                  onClick={() => setCat(c.id)}
                >
                  <Icon size={15} strokeWidth={2.5} />
                  {c.label}
                </button>
              );
            })}
          </div>
        </label>

        <label style={styles.field}>
          <span style={styles.label}>Their name</span>
          <input style={styles.input} value={name} placeholder="e.g. Ramesh Kumar"
            onChange={(e) => setName(e.target.value)} />
        </label>

        <label style={styles.field}>
          <span style={styles.label}>What they do</span>
          <input style={styles.input} value={trade} placeholder="e.g. Plumbing & fittings"
            onChange={(e) => setTrade(e.target.value)} />
        </label>

        <label style={styles.field}>
          <span style={styles.label}>Why you recommend them</span>
          <textarea style={styles.textarea} value={note} rows={3}
            placeholder="Tell neighbours about the work, price, reliability…"
            onChange={(e) => setNote(e.target.value)} />
        </label>

        <button
          style={{ ...styles.submit, ...(valid ? {} : styles.submitOff) }}
          disabled={!valid}
          onClick={() =>
            onAdd({
              cat, name, trade: trade || catMetaLabel(cat), note,
              rec: 1, verified: false, distance: "0.2 km", phone: "Ask in chat",
              by: "You", tags: ["New"], helpful: 0, replies: 0,
            })
          }
        >
          Post recommendation
        </button>
      </div>
    </div>
  );
}

function catMetaLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label || "Service";
}

const css = `
  * { box-sizing: border-box; }
  .rail::-webkit-scrollbar { display: none; }
  .rail { -ms-overflow-style: none; scrollbar-width: none; }
  .chip:hover { border-color: #0B6E4F; }
  input:focus, textarea:focus { outline: none; border-color: #0B6E4F !important; }
  @media (prefers-reduced-motion: no-preference) {
    article { animation: rise .35s ease both; }
    @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  }
`;

const styles = {
  shell: {
    maxWidth: 480, margin: "0 auto", minHeight: "100vh",
    background: "#FBF8F2", fontFamily: "'Segoe UI', system-ui, sans-serif",
    color: "#2B2520", paddingBottom: 40,
  },
  header: { padding: "18px 16px 12px", position: "sticky", top: 0, zIndex: 10,
    background: "#FBF8F2", borderBottom: "1px solid #ECE5D8" },
  brandRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14 },
  logo: { width: 40, height: 40, borderRadius: 12, background: "#0B6E4F",
    display: "grid", placeItems: "center", boxShadow: "0 4px 12px rgba(11,110,79,.3)" },
  logoMark: { color: "#fff", fontSize: 22, fontWeight: 800, lineHeight: 1 },
  brand: { fontSize: 19, fontWeight: 800, letterSpacing: -0.4 },
  loc: { fontSize: 11.5, color: "#7a7268", display: "flex", alignItems: "center", gap: 3, fontWeight: 600 },
  askBtn: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 5,
    background: "#E4572E", color: "#fff", border: "none", padding: "9px 14px",
    borderRadius: 11, fontWeight: 700, fontSize: 13, cursor: "pointer",
    boxShadow: "0 4px 12px rgba(228,87,46,.28)" },
  searchWrap: { display: "flex", alignItems: "center", gap: 8, background: "#fff",
    border: "1px solid #ECE5D8", borderRadius: 12, padding: "10px 12px" },
  search: { border: "none", outline: "none", flex: 1, fontSize: 14.5, background: "transparent", color: "#2B2520" },
  rail: { display: "flex", gap: 8, padding: "12px 16px", overflowX: "auto" },
  chip: { display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap",
    background: "#fff", border: "1px solid #ECE5D8", borderRadius: 999,
    padding: "8px 13px", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
    color: "#5a5248", transition: "all .15s" },
  chipOn: { background: "#0B6E4F", color: "#fff", borderColor: "#0B6E4F" },
  subBar: { display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "4px 16px 10px" },
  count: { fontSize: 12, color: "#7a7268", fontWeight: 600 },
  sortWrap: { display: "flex", alignItems: "center", gap: 4 },
  sortBtn: { background: "none", border: "none", fontSize: 11.5, fontWeight: 600,
    color: "#9a9286", cursor: "pointer", padding: "3px 6px", borderRadius: 6 },
  sortOn: { color: "#0B6E4F", background: "#E7F0EC" },
  feed: { padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 },
  card: { background: "#fff", borderRadius: 16, padding: 16,
    border: "1px solid #EFE9DD", boxShadow: "0 1px 3px rgba(0,0,0,.03)" },
  cardTop: { display: "flex", alignItems: "center", gap: 11, marginBottom: 12 },
  avatar: { width: 42, height: 42, borderRadius: 12, display: "grid",
    placeItems: "center", flexShrink: 0 },
  nameRow: { display: "flex", alignItems: "center", gap: 7 },
  name: { fontWeight: 800, fontSize: 15.5, letterSpacing: -0.2 },
  verified: { display: "inline-flex", alignItems: "center", gap: 2, fontSize: 10.5,
    fontWeight: 700, color: "#0B6E4F", background: "#E7F0EC", padding: "2px 6px", borderRadius: 6 },
  trade: { fontSize: 12.5, color: "#7a7268", fontWeight: 600, marginTop: 1 },
  recBadge: { display: "flex", alignItems: "center", gap: 3, background: "#FDF0E9",
    color: "#E4572E", fontWeight: 800, fontSize: 13, padding: "5px 9px", borderRadius: 9 },
  quote: { fontSize: 14, lineHeight: 1.5, color: "#3a342d", position: "relative",
    paddingLeft: 4, marginBottom: 12 },
  quoteMark: { color: "#E4572E", fontWeight: 800, fontSize: 20, marginRight: 2 },
  tagRow: { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginBottom: 10 },
  tag: { fontSize: 11, fontWeight: 700, color: "#0B6E4F", background: "#E7F0EC",
    padding: "4px 9px", borderRadius: 7 },
  dist: { marginLeft: "auto", fontSize: 11, color: "#9a9286", fontWeight: 600,
    display: "flex", alignItems: "center", gap: 2 },
  metaRow: { marginBottom: 12 },
  by: { fontSize: 11.5, color: "#9a9286", fontWeight: 600, fontStyle: "italic" },
  actions: { display: "flex", alignItems: "center", gap: 8, borderTop: "1px solid #F2ECE0",
    paddingTop: 12 },
  action: { display: "flex", alignItems: "center", gap: 5, background: "none",
    border: "none", color: "#5a5248", fontWeight: 700, fontSize: 12.5, cursor: "pointer",
    padding: "4px 6px", borderRadius: 8 },
  actionOn: { color: "#0B6E4F" },
  contactBtn: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 5,
    background: "#0B6E4F", color: "#fff", border: "none", padding: "8px 12px",
    borderRadius: 10, fontWeight: 700, fontSize: 12, cursor: "pointer" },
  footNote: { display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
    fontSize: 10.5, color: "#9a9286", padding: "18px 24px 0", textAlign: "center",
    fontWeight: 600, lineHeight: 1.5 },
  empty: { textAlign: "center", padding: "50px 20px" },
  emptyIcon: { fontSize: 38, marginBottom: 10 },
  emptyTitle: { fontWeight: 800, fontSize: 15, marginBottom: 5 },
  emptySub: { fontSize: 13, color: "#7a7268", lineHeight: 1.5 },
  overlay: { position: "fixed", inset: 0, background: "rgba(43,37,32,.45)",
    display: "grid", placeItems: "end center", zIndex: 50, backdropFilter: "blur(2px)" },
  modal: { background: "#FBF8F2", width: "100%", maxWidth: 480, borderRadius: "20px 20px 0 0",
    padding: 20, maxHeight: "90vh", overflowY: "auto" },
  modalHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 },
  modalTitle: { fontSize: 18, fontWeight: 800, letterSpacing: -0.3 },
  modalSub: { fontSize: 12.5, color: "#7a7268", fontWeight: 600, marginTop: 2 },
  closeBtn: { background: "#fff", border: "1px solid #ECE5D8", borderRadius: 10,
    width: 34, height: 34, display: "grid", placeItems: "center", cursor: "pointer", color: "#5a5248" },
  field: { display: "block", marginBottom: 16 },
  label: { display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 7, color: "#3a342d" },
  catGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7 },
  catPick: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
    background: "#fff", border: "1px solid #ECE5D8", borderRadius: 11, padding: "10px 4px",
    fontSize: 10.5, fontWeight: 700, cursor: "pointer", color: "#5a5248" },
  catPickOn: { background: "#0B6E4F", color: "#fff", borderColor: "#0B6E4F" },
  input: { width: "100%", border: "1px solid #ECE5D8", borderRadius: 11, padding: "11px 13px",
    fontSize: 14, background: "#fff", color: "#2B2520" },
  textarea: { width: "100%", border: "1px solid #ECE5D8", borderRadius: 11, padding: "11px 13px",
    fontSize: 14, background: "#fff", color: "#2B2520", resize: "vertical", fontFamily: "inherit" },
  submit: { width: "100%", background: "#E4572E", color: "#fff", border: "none",
    padding: "14px", borderRadius: 13, fontWeight: 800, fontSize: 15, cursor: "pointer",
    boxShadow: "0 4px 14px rgba(228,87,46,.3)" },
  submitOff: { background: "#D8D0C2", boxShadow: "none", cursor: "not-allowed" },
};
