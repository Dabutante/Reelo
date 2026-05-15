import React, { useState, useMemo } from 'react';

const BAREME_VOITURE = {
  '3CV-': [
    [5000, 0.529, 0],
    [20000, 0.316, 1065],
    [Infinity, 0.37, 0],
  ],
  '4CV': [
    [5000, 0.606, 0],
    [20000, 0.34, 1330],
    [Infinity, 0.407, 0],
  ],
  '5CV': [
    [5000, 0.636, 0],
    [20000, 0.357, 1395],
    [Infinity, 0.427, 0],
  ],
  '6CV': [
    [5000, 0.665, 0],
    [20000, 0.374, 1457],
    [Infinity, 0.447, 0],
  ],
  '7CV+': [
    [5000, 0.697, 0],
    [20000, 0.394, 1515],
    [Infinity, 0.47, 0],
  ],
};
function bareme(km, t) {
  for (const [max, r, f] of t) if (km <= max) return km * r + f;
  return 0;
}
const REPAS_HOME = 5.2;
const F10_MIN = 495;
const F10_MAX = 14426;

// ── Logo SVG Reelo ──────────────────────────────────────────
function ReeloLogo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="36" height="36" rx="10" fill="url(#grad)" />
      <defs>
        <linearGradient
          id="grad"
          x1="0"
          y1="0"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
      </defs>
      {/* Feuille euro stylisée */}
      <text
        x="8"
        y="26"
        fontSize="20"
        fill="white"
        fontWeight="900"
        fontFamily="Georgia,serif"
      >
        €
      </text>
      {/* Petite flèche retour en haut à droite */}
      <path
        d="M26 8 L30 8 L30 12"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 8 L24 14"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ── Styles ──────────────────────────────────────────────────
const s = {
  wrap: {
    minHeight: '100vh',
    background: '#0b0f18',
    color: '#dde4f0',
    fontFamily: 'system-ui,sans-serif',
    padding: '0 0 60px',
  },
  nav: {
    background: '#0f1520',
    borderBottom: '1px solid #1a2535',
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    position: 'sticky',
    top: 0,
    zIndex: 99,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10 },
  wordmark: {
    fontWeight: 800,
    fontSize: 20,
    color: '#fff',
    letterSpacing: '-0.03em',
  },
  wordmark2: { color: '#22c55e' },
  tagline: {
    fontSize: 10,
    color: '#3a5a45',
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginTop: 1,
  },
  badge: {
    fontSize: 10,
    fontWeight: 700,
    color: '#22c55e',
    background: '#22c55e18',
    border: '1px solid #22c55e30',
    padding: '3px 9px',
    borderRadius: 20,
    letterSpacing: '0.05em',
  },
  hero: {
    background: 'linear-gradient(160deg,#0f1a0e 0%,#0b0f18 60%)',
    borderBottom: '1px solid #1a2535',
    padding: '28px 20px 24px',
  },
  heroInner: { maxWidth: 860, margin: '0 auto' },
  heroTitle: {
    fontSize: 'clamp(20px,4vw,28px)',
    fontWeight: 800,
    color: '#fff',
    margin: '0 0 6px',
    lineHeight: 1.2,
  },
  heroSub: { fontSize: 13, color: '#4a6a55', lineHeight: 1.5, maxWidth: 480 },
  max: { maxWidth: 860, margin: '0 auto', padding: '20px 16px 0' },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 280px',
    gap: 16,
    alignItems: 'start',
  },
  card: {
    background: '#131c2a',
    border: '1px solid #1a2535',
    borderRadius: 12,
    marginBottom: 10,
  },
  head: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  body: { padding: '4px 16px 16px', borderTop: '1px solid #1a2535' },
  lbl: {
    fontSize: 11,
    fontWeight: 700,
    color: '#4a6070',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 5,
    marginTop: 12,
    display: 'block',
  },
  inp: {
    width: '100%',
    padding: '8px 10px',
    background: '#090d14',
    border: '1px solid #1a2535',
    borderRadius: 7,
    color: '#dde4f0',
    fontSize: 13,
    outline: 'none',
    boxSizing: 'border-box',
  },
  sel: {
    width: '100%',
    padding: '8px 10px',
    background: '#090d14',
    border: '1px solid #1a2535',
    borderRadius: 7,
    color: '#dde4f0',
    fontSize: 13,
    outline: 'none',
    boxSizing: 'border-box',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '7px 0',
    borderBottom: '1px solid #131c26',
    fontSize: 13,
  },
  info: {
    fontSize: 11,
    color: '#4a6070',
    background: '#090d14',
    padding: '8px 10px',
    borderRadius: 7,
    marginTop: 10,
    lineHeight: 1.5,
  },
  total: {
    textAlign: 'center',
    padding: '16px',
    background: '#090d14',
    borderRadius: 10,
    marginBottom: 12,
  },
  chip: (on, c) => ({
    display: 'inline-block',
    padding: '4px 11px',
    borderRadius: 20,
    fontSize: 11,
    cursor: 'pointer',
    border: `1px solid ${on ? c : '#1a2535'}`,
    background: on ? c + '22' : 'transparent',
    color: on ? c : '#4a6070',
    marginRight: 4,
    marginBottom: 4,
    fontWeight: on ? 700 : 400,
  }),
};

function Inp({ label, value, onChange, suffix, hint }) {
  const [disp, setDisp] = useState(value === 0 ? '' : String(value));
  React.useEffect(() => {
    setDisp(value === 0 ? '0' : String(value));
  }, [value]);
  return (
    <div>
      <span style={s.lbl}>{label}</span>
      {hint && (
        <div style={{ fontSize: 11, color: '#2a3a50', marginBottom: 4 }}>
          {hint}
        </div>
      )}
      <div style={{ display: 'flex' }}>
        <input
          type="number"
          min={0}
          value={disp}
          onFocus={() => {
            if (parseFloat(disp) === 0) setDisp('');
          }}
          onBlur={() => {
            if (disp === '') {
              setDisp('0');
              onChange(0);
            }
          }}
          onChange={(e) => {
            setDisp(e.target.value);
            const p = parseFloat(e.target.value);
            if (!isNaN(p)) onChange(p);
          }}
          style={{ ...s.inp, borderRadius: suffix ? '7px 0 0 7px' : '7px' }}
        />
        {suffix && (
          <span
            style={{
              padding: '8px 10px',
              background: '#060910',
              border: '1px solid #1a2535',
              borderLeft: 'none',
              borderRadius: '0 7px 7px 0',
              fontSize: 12,
              color: '#2a3a50',
              whiteSpace: 'nowrap',
            }}
          >
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function Tog({ label, value, onChange }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 0',
        borderBottom: '1px solid #131c26',
      }}
    >
      <span style={{ fontSize: 13, color: '#8a9ab0' }}>{label}</span>
      <button
        onClick={() => onChange(!value)}
        style={{
          width: 40,
          height: 22,
          borderRadius: 11,
          border: 'none',
          cursor: 'pointer',
          background: value ? '#22c55e' : '#1a2535',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 3,
            left: value ? 20 : 3,
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: '#fff',
            transition: 'left .15s',
          }}
        />
      </button>
    </div>
  );
}

function Sec({
  id,
  open,
  onToggle,
  icon,
  title,
  amount,
  color = '#22c55e',
  children,
}) {
  return (
    <div style={s.card}>
      <div style={s.head} onClick={onToggle}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#c0d0e0' }}>
          {icon} {title}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {amount > 0 && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color,
                background: color + '18',
                padding: '2px 8px',
                borderRadius: 12,
                fontFamily: 'monospace',
              }}
            >
              {amount.toFixed(0)} €
            </span>
          )}
          <span style={{ color: '#2a3a50', fontSize: 14 }}>
            {open ? '▾' : '▸'}
          </span>
        </span>
      </div>
      {open && <div style={s.body}>{children}</div>}
    </div>
  );
}

const FUELS = [
  { v: 'essence', l: '⛽ Essence' },
  { v: 'diesel', l: '🔶 Diesel' },
  { v: 'hybride', l: '🔋 Hybride' },
  { v: 'elec_r', l: '⚡ Hybride R. +20%' },
  { v: 'elec', l: '⚡ Électrique +20%' },
  { v: 'gpl', l: '🟣 GPL' },
];

function ExportImpots({
  r,
  sal,
  vOn,
  cv,
  fuel,
  kmV,
  jV,
  tcOn,
  tcAn,
  tc50,
  dOn,
  kmD,
  jD,
  rOn,
  rCo,
  rJ,
  rAv,
  tOn,
  tJ,
  tMet,
  fOn,
  fCo,
  fDoc,
  div,
}) {
  const [copied, setCopied] = useState(false);
  const lines = [
    '╔══════════════════════════════════════════╗',
    '║       REELO — Frais Réels 2024           ║',
    '║  Déclaration impôts 2025 · art. 83 CGI   ║',
    '╚══════════════════════════════════════════╝',
    '',
    `Salaire net imposable    : ${sal.toFixed(0)} €`,
    `Déduction forfaitaire 10%: ${r.forfait.toFixed(0)} € (référence)`,
    '',
    '── DÉTAIL DES FRAIS RÉELS ──────────────────',
    '',
  ];
  if (tcOn) {
    lines.push('● TRANSPORTS EN COMMUN');
    lines.push(`  Abonnement(s) annuel : ${tcAn.toFixed(0)} €`);
    if (tc50)
      lines.push(
        `  Prise en charge employeur 50% : -${(tcAn * 0.5).toFixed(0)} €`
      );
    lines.push(`  → Déductible : ${r.fTC.toFixed(2)} €`);
    lines.push('');
  }
  if (vOn) {
    const km = kmV * 2 * jV;
    const boost =
      fuel === 'elec' || fuel === 'elec_r'
        ? ' × 1,20 (électrique/hybride)'
        : '';
    lines.push('● FRAIS KILOMÉTRIQUES');
    lines.push(`  Véhicule : ${cv} — ${fuel}`);
    lines.push(
      `  ${kmV} km × 2 × ${jV} j = ${km.toFixed(
        0
      )} km · Barème DGFIP 2024${boost}`
    );
    lines.push(`  → Déductible : ${r.fV.toFixed(2)} €`);
    lines.push('');
  }
  if (dOn) {
    lines.push('● TRANSPORTS DOUX (vélo / trottinette)');
    lines.push(
      `  ${kmD} km × 2 × ${jD} j = ${(kmD * 2 * jD).toFixed(
        0
      )} km × 0,25 € (LOM 2019)`
    );
    lines.push(`  → Déductible : ${r.fD.toFixed(2)} €`);
    lines.push('');
  }
  if (r.transport > 0) {
    lines.push(`  TOTAL TRANSPORT NET : ${r.transport.toFixed(2)} €`);
    lines.push('');
  }
  if (rOn) {
    lines.push('● FRAIS DE REPAS');
    lines.push(
      `  (${rCo} − ${REPAS_HOME}${rAv > 0 ? ` − ${rAv}` : ''}) × ${rJ} repas`
    );
    lines.push(`  → Déductible : ${r.fR.toFixed(2)} €`);
    lines.push('');
  }
  if (tOn) {
    lines.push('● TÉLÉTRAVAIL / BUREAU');
    lines.push(
      tMet === 'forfait'
        ? `  Forfait : ${tJ} j × 2,50 € (plaf. 580 €)`
        : '  Méthode réelle (quote-part loyer + charges)'
    );
    lines.push(`  → Déductible : ${r.fT.toFixed(2)} €`);
    lines.push('');
  }
  if (fOn && fCo + fDoc > 0) {
    lines.push('● FORMATION & DOCUMENTATION');
    lines.push(`  → Déductible : ${r.fF.toFixed(2)} €`);
    lines.push('');
  }
  if (div > 0) {
    lines.push('● AUTRES FRAIS');
    lines.push(`  → Déductible : ${div.toFixed(2)} €`);
    lines.push('');
  }
  lines.push('── RÉSULTAT ────────────────────────────────', '');
  lines.push(`TOTAL FRAIS RÉELS         : ${r.total.toFixed(2)} €`);
  lines.push(`Déduction forfaitaire 10% : ${r.forfait.toFixed(2)} €`);
  lines.push(
    `Écart                     : ${r.gain >= 0 ? '+' : ''}${r.gain.toFixed(
      2
    )} €`
  );
  lines.push('');
  lines.push(
    r.gain > 0
      ? `✅ OPTEZ POUR LES FRAIS RÉELS (+${r.gain.toFixed(0)} €)`
      : `⚠️  GARDEZ LE FORFAIT 10% (plus avantageux de ${Math.abs(
          r.gain
        ).toFixed(0)} €)`
  );
  lines.push('', '── COMMENT SAISIR SUR IMPOTS.GOUV.FR ────────', '');
  lines.push('1. Connectez-vous sur impots.gouv.fr');
  lines.push('2. Déclaration de revenus → Étape 3');
  lines.push('3. Revenus → Traitements et salaires');
  lines.push('4. Cochez « Frais réels » (décochez le forfait)');
  lines.push(`5. Saisissez : ${r.total.toFixed(2)} €`);
  lines.push('⚠️  Conservez TOUS vos justificatifs !', '');
  lines.push('╔══════════════════════════════════════════╗');
  lines.push('║  Généré par Reelo · reelo.fr             ║');
  lines.push('║  Barèmes DGFIP 2024 — à titre indicatif  ║');
  lines.push('╚══════════════════════════════════════════╝');
  const txt = lines.join('\n');
  const copy = () => {
    navigator.clipboard.writeText(txt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };
  return (
    <div style={{ marginTop: 12 }}>
      <div
        style={{
          background: '#090d14',
          border: '1px solid #1a2535',
          borderRadius: 10,
          padding: '12px 14px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: '#8a9ab0' }}>
            📋 Prêt à coller
          </span>
          <button
            onClick={copy}
            style={{
              padding: '6px 14px',
              borderRadius: 7,
              border: 'none',
              cursor: 'pointer',
              background: copied ? '#22c55e22' : '#22c55e',
              color: copied ? '#22c55e' : '#000',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {copied ? '✓ Copié !' : 'Copier'}
          </button>
        </div>
        <pre
          style={{
            fontSize: 10.5,
            color: '#3a6050',
            lineHeight: 1.7,
            margin: 0,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            maxHeight: 220,
            overflowY: 'auto',
            fontFamily: 'monospace',
          }}
        >
          {txt}
        </pre>
      </div>
    </div>
  );
}

export default function App() {
  const [op, setOp] = useState('base');
  const t = (id) => setOp((p) => (p === id ? null : id));

  const [sal, setSal] = useState(36000);
  const [remb, setRemb] = useState(0);
  const [tcOn, setTcOn] = useState(false);
  const [tcAn, setTcAn] = useState(0);
  const [tc50, setTc50] = useState(true);
  const [vOn, setVOn] = useState(false);
  const [cv, setCv] = useState('5CV');
  const [fuel, setFuel] = useState('essence');
  const [kmV, setKmV] = useState(0);
  const [jV, setJV] = useState(218);
  const [dOn, setDOn] = useState(false);
  const [kmD, setKmD] = useState(0);
  const [jD, setJD] = useState(218);
  const [rOn, setROn] = useState(false);
  const [rCo, setRCo] = useState(0);
  const [rJ, setRJ] = useState(0);
  const [rAv, setRAv] = useState(0);
  const [tOn, setTOn] = useState(false);
  const [tJ, setTJ] = useState(0);
  const [tMet, setTMet] = useState('forfait');
  const [tSu, setTSu] = useState(0);
  const [tSt, setTSt] = useState(0);
  const [tLo, setTLo] = useState(0);
  const [tCh, setTCh] = useState(0);
  const [fOn, setFOn] = useState(false);
  const [fCo, setFCo] = useState(0);
  const [fDoc, setFDoc] = useState(0);
  const [div, setDiv] = useState(0);
  const [showExp, setShowExp] = useState(false);

  const r = useMemo(() => {
    const fTC = tcOn ? (tc50 ? tcAn * 0.5 : tcAn) : 0;
    let fV = 0;
    if (vOn) {
      const km = kmV * 2 * jV;
      const base = bareme(km, BAREME_VOITURE[cv]);
      const boost = fuel === 'elec' || fuel === 'elec_r' ? 1.2 : 1;
      fV = Math.max(0, base * boost);
    }
    const fD = dOn ? kmD * 2 * jD * 0.25 : 0;
    const fR = rOn ? Math.max(0, rCo - REPAS_HOME - rAv) * rJ : 0;
    let fT = 0;
    if (tOn) {
      if (tMet === 'forfait') fT = Math.min(tJ * 2.5, 580);
      else {
        const ratio = tSt > 0 ? tSu / tSt : 0;
        fT = (tLo + tCh) * 12 * ratio;
      }
    }
    const fF = fOn ? fCo + fDoc : 0;
    const transport = Math.max(0, fTC + fV + fD - remb);
    const total = transport + fR + fT + fF + div;
    const forfait = Math.min(Math.max(sal * 0.1, F10_MIN), F10_MAX);
    return {
      fTC,
      fV,
      fD,
      fR,
      fT,
      fF,
      transport,
      total,
      forfait,
      gain: total - forfait,
    };
  }, [
    sal,
    remb,
    tcOn,
    tcAn,
    tc50,
    vOn,
    cv,
    fuel,
    kmV,
    jV,
    dOn,
    kmD,
    jD,
    rOn,
    rCo,
    rJ,
    rAv,
    tOn,
    tJ,
    tMet,
    tSu,
    tSt,
    tLo,
    tCh,
    fOn,
    fCo,
    fDoc,
    div,
  ]);

  const G = '#22c55e',
    B = '#60a5fa',
    A = '#fbbf24';

  return (
    <div style={s.wrap}>
      {/* ── NAVBAR ── */}
      <nav style={s.nav}>
        <div style={s.brand}>
          <ReeloLogo size={34} />
          <div>
            <div style={s.wordmark}>
              Ree<span style={s.wordmark2}>lo</span>
            </div>
            <div style={s.tagline}>Frais réels · Impôts 2025</div>
          </div>
        </div>
        <span style={s.badge}>Bêta gratuite</span>
      </nav>

      {/* ── HERO ── */}
      <div style={s.hero}>
        <div style={s.heroInner}>
          <h1 style={s.heroTitle}>
            Calculez vos frais réels
            <br />
            <span style={{ color: G }}>
              et récupérez ce qui vous appartient.
            </span>
          </h1>
          <p style={s.heroSub}>
            Barèmes officiels DGFIP 2024 · Tous postes déductibles · Comparaison
            automatique avec le forfait 10% · Export prêt pour impots.gouv.fr
          </p>
        </div>
      </div>

      {/* ── CONTENU ── */}
      <div style={s.max}>
        <div style={s.grid}>
          {/* FORMULAIRE */}
          <div>
            <Sec
              id="base"
              open={op === 'base'}
              onToggle={() => t('base')}
              icon="📋"
              title="Informations générales"
              color={B}
            >
              <Inp
                label="Salaire net imposable annuel"
                value={sal}
                onChange={setSal}
                suffix="€/an"
                hint="Case 1AJ de votre déclaration"
              />
              <Inp
                label="Remboursements employeur (transport)"
                value={remb}
                onChange={setRemb}
                suffix="€/an"
                hint="IKV, forfait mobilité, abonnement TC pris en charge"
              />
            </Sec>

            <Sec
              id="tc"
              open={op === 'tc'}
              onToggle={() => t('tc')}
              icon="🚇"
              title="Transports en commun"
              amount={tcOn ? r.fTC : 0}
              color={B}
            >
              <Tog label="Activer" value={tcOn} onChange={setTcOn} />
              {tcOn && (
                <>
                  <Inp
                    label="Coût annuel abonnement(s)"
                    value={tcAn}
                    onChange={setTcAn}
                    suffix="€/an"
                    hint="Métro, RER, TER, bus, tramway…"
                  />
                  <Tog
                    label="Employeur prend en charge 50% (obligatoire)"
                    value={tc50}
                    onChange={setTc50}
                  />
                  <div style={s.info}>
                    Part déductible :{' '}
                    <b style={{ color: B }}>{r.fTC.toFixed(2)} €</b>
                  </div>
                </>
              )}
            </Sec>

            <Sec
              id="v"
              open={op === 'v'}
              onToggle={() => t('v')}
              icon="🚗"
              title="Voiture — barème kilométrique"
              amount={vOn ? r.fV : 0}
              color="#a78bfa"
            >
              <Tog label="Activer" value={vOn} onChange={setVOn} />
              {vOn && (
                <>
                  <span style={s.lbl}>
                    Puissance fiscale (CV — carte grise)
                  </span>
                  <select
                    value={cv}
                    onChange={(e) => setCv(e.target.value)}
                    style={s.sel}
                  >
                    {Object.keys(BAREME_VOITURE).map((k) => (
                      <option key={k}>{k}</option>
                    ))}
                  </select>
                  <span style={s.lbl}>Carburant / motorisation</span>
                  <div style={{ marginTop: 4 }}>
                    {FUELS.map((f) => (
                      <span
                        key={f.v}
                        style={s.chip(fuel === f.v, '#a78bfa')}
                        onClick={() => setFuel(f.v)}
                      >
                        {f.l}
                      </span>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 8,
                    }}
                  >
                    <Inp
                      label="Distance aller"
                      value={kmV}
                      onChange={setKmV}
                      suffix="km"
                      hint="A/R calculé auto"
                    />
                    <Inp
                      label="Jours/an"
                      value={jV}
                      onChange={setJV}
                      suffix="jours"
                    />
                  </div>
                  <div style={s.info}>
                    {(kmV * 2 * jV).toFixed(0)} km × barème {cv}
                    {fuel === 'elec' || fuel === 'elec_r'
                      ? ' × 1,20'
                      : ''} ={' '}
                    <b style={{ color: '#a78bfa' }}>{r.fV.toFixed(2)} €</b>
                  </div>
                </>
              )}
            </Sec>

            <Sec
              id="d"
              open={op === 'd'}
              onToggle={() => t('d')}
              icon="🚴"
              title="Vélo / Trottinette / Transports doux"
              amount={dOn ? r.fD : 0}
              color="#2dd4bf"
            >
              <Tog label="Activer" value={dOn} onChange={setDOn} />
              {dOn && (
                <>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 8,
                    }}
                  >
                    <Inp
                      label="Distance aller"
                      value={kmD}
                      onChange={setKmD}
                      suffix="km"
                    />
                    <Inp
                      label="Jours/an"
                      value={jD}
                      onChange={setJD}
                      suffix="jours"
                    />
                  </div>
                  <div style={s.info}>
                    Taux légal : 0,25 €/km A/R (LOM 2019) ·{' '}
                    {(kmD * 2 * jD).toFixed(0)} km →{' '}
                    <b style={{ color: '#2dd4bf' }}>{r.fD.toFixed(2)} €</b>
                  </div>
                </>
              )}
            </Sec>

            <Sec
              id="r"
              open={op === 'r'}
              onToggle={() => t('r')}
              icon="🍽️"
              title="Frais de repas"
              amount={rOn ? r.fR : 0}
              color="#f97316"
            >
              <Tog label="Activer" value={rOn} onChange={setROn} />
              {rOn && (
                <>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      gap: 8,
                    }}
                  >
                    <Inp
                      label="Coût/repas"
                      value={rCo}
                      onChange={setRCo}
                      suffix="€"
                    />
                    <Inp
                      label="Nb repas/an"
                      value={rJ}
                      onChange={setRJ}
                      suffix="repas"
                    />
                    <Inp
                      label="Avantage empl."
                      value={rAv}
                      onChange={setRAv}
                      suffix="€/repas"
                      hint="Ticket-resto, cantine"
                    />
                  </div>
                  <div style={s.info}>
                    Part déductible/repas :{' '}
                    {Math.max(0, rCo - REPAS_HOME - rAv).toFixed(2)} € · Total :{' '}
                    <b style={{ color: '#f97316' }}>{r.fR.toFixed(2)} €</b>
                  </div>
                </>
              )}
            </Sec>

            <Sec
              id="tele"
              open={op === 'tele'}
              onToggle={() => t('tele')}
              icon="🏠"
              title="Télétravail / Bureau à domicile"
              amount={tOn ? r.fT : 0}
              color="#818cf8"
            >
              <Tog label="Activer" value={tOn} onChange={setTOn} />
              {tOn && (
                <>
                  <span style={s.lbl}>Méthode</span>
                  <select
                    value={tMet}
                    onChange={(e) => setTMet(e.target.value)}
                    style={s.sel}
                  >
                    <option value="forfait">
                      Forfait 2,50 €/jour (max 580 €/an)
                    </option>
                    <option value="reel">
                      Frais réels (quote-part loyer + charges)
                    </option>
                  </select>
                  {tMet === 'forfait' ? (
                    <Inp
                      label="Jours de télétravail"
                      value={tJ}
                      onChange={setTJ}
                      suffix="jours"
                      hint="Max 232j pour 580 €"
                    />
                  ) : (
                    <>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: 8,
                        }}
                      >
                        <Inp
                          label="Surface bureau"
                          value={tSu}
                          onChange={setTSu}
                          suffix="m²"
                        />
                        <Inp
                          label="Surface totale"
                          value={tSt}
                          onChange={setTSt}
                          suffix="m²"
                        />
                        <Inp
                          label="Loyer mensuel"
                          value={tLo}
                          onChange={setTLo}
                          suffix="€/mois"
                        />
                        <Inp
                          label="Charges (élec, internet…)"
                          value={tCh}
                          onChange={setTCh}
                          suffix="€/mois"
                        />
                      </div>
                      <div style={s.info}>
                        Quote-part pro :{' '}
                        {tSt > 0 ? ((tSu / tSt) * 100).toFixed(1) : 0}% →{' '}
                        <b style={{ color: '#818cf8' }}>{r.fT.toFixed(2)} €</b>
                      </div>
                    </>
                  )}
                </>
              )}
            </Sec>

            <Sec
              id="f"
              open={op === 'f'}
              onToggle={() => t('f')}
              icon="📚"
              title="Formation & documentation"
              amount={fOn ? r.fF : 0}
              color={A}
            >
              <Tog label="Activer" value={fOn} onChange={setFOn} />
              {fOn && (
                <>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 8,
                    }}
                  >
                    <Inp
                      label="Frais de formation"
                      value={fCo}
                      onChange={setFCo}
                      suffix="€/an"
                      hint="Non remboursés"
                    />
                    <Inp
                      label="Documentation pro"
                      value={fDoc}
                      onChange={setFDoc}
                      suffix="€/an"
                      hint="Livres, revues…"
                    />
                  </div>
                  <div style={s.info}>
                    ⚠️ Cotisations syndicales → préférez le crédit d'impôt case
                    7AC (66%).
                  </div>
                </>
              )}
            </Sec>

            <Sec
              id="dv"
              open={op === 'dv'}
              onToggle={() => t('dv')}
              icon="📎"
              title="Autres frais professionnels"
              amount={div > 0 ? div : 0}
              color="#94a3b8"
            >
              <Inp
                label="Autres frais déductibles"
                value={div}
                onChange={setDiv}
                suffix="€/an"
                hint="Matériel pro, vêtements imposés, double résidence…"
              />
              <div style={s.info}>
                Justificatifs obligatoires. Exemples : EPI, outillage ≤500€
                (déduction immédiate), uniforme imposé.
              </div>
            </Sec>
          </div>

          {/* RÉSULTATS */}
          <div style={{ position: 'sticky', top: 68 }}>
            <div style={{ ...s.card, padding: 0 }}>
              {/* Total */}
              <div style={{ padding: '16px 16px 0' }}>
                <div style={s.total}>
                  <div
                    style={{
                      fontSize: 10,
                      color: '#2a3a50',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: 4,
                    }}
                  >
                    Total frais réels
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: G,
                      fontFamily: 'monospace',
                      lineHeight: 1,
                    }}
                  >
                    {r.total.toFixed(0)} €
                  </div>
                  <div style={{ fontSize: 11, color: '#2a4a35', marginTop: 4 }}>
                    à déclarer en case frais réels
                  </div>
                </div>
              </div>

              {/* Détail */}
              <div style={{ padding: '0 16px 12px' }}>
                <div
                  style={{
                    fontSize: 11,
                    color: '#2a3a50',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: 6,
                  }}
                >
                  Détail
                </div>
                {[
                  ['🚇 TC', r.fTC, B],
                  ['🚗 Voiture', r.fV, '#a78bfa'],
                  ['🚴 Doux', r.fD, '#2dd4bf'],
                  ['  − Remb.', remb, '#f87171'],
                  ['🍽️ Repas', r.fR, '#f97316'],
                  ['🏠 Télétravail', r.fT, '#818cf8'],
                  ['📚 Formation', r.fF, A],
                  ['📎 Autres', div, '#94a3b8'],
                ].map(([lbl, amt, c], i) => (
                  <div
                    key={i}
                    style={{ ...s.row, opacity: amt === 0 ? 0.3 : 1 }}
                  >
                    <span style={{ color: '#6a7a90', fontSize: 12 }}>
                      {lbl}
                    </span>
                    <span
                      style={{
                        fontFamily: 'monospace',
                        fontSize: 12,
                        fontWeight: 700,
                        color: lbl.startsWith('  −') ? '#f87171' : c,
                      }}
                    >
                      {lbl.startsWith('  −') && amt > 0 ? '−' : ''}
                      {amt.toFixed(0)} €
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    ...s.row,
                    borderTop: '2px solid #1a2535',
                    marginTop: 4,
                    paddingTop: 8,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: '#c0d0e0', fontSize: 13 }}>
                    Transport net
                  </span>
                  <span
                    style={{ fontFamily: 'monospace', fontSize: 13, color: B }}
                  >
                    {r.transport.toFixed(0)} €
                  </span>
                </div>
              </div>

              {/* Comparaison */}
              <div
                style={{ borderTop: '1px solid #1a2535', padding: '12px 16px' }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: '#2a3a50',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: 8,
                  }}
                >
                  Vs. Forfait 10%
                </div>
                <div style={s.row}>
                  <span style={{ color: '#6a7a90', fontSize: 12 }}>
                    Frais réels (Reelo)
                  </span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 12,
                      fontWeight: 700,
                      color: G,
                    }}
                  >
                    {r.total.toFixed(0)} €
                  </span>
                </div>
                <div style={s.row}>
                  <span style={{ color: '#6a7a90', fontSize: 12 }}>
                    Forfait 10%
                  </span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 12,
                      fontWeight: 700,
                      color: A,
                    }}
                  >
                    {r.forfait.toFixed(0)} €
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 10,
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: r.gain > 0 ? '#22c55e12' : '#fbbf2412',
                    border: `1px solid ${
                      r.gain > 0 ? '#22c55e30' : '#fbbf2430'
                    }`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: r.gain > 0 ? G : A,
                    }}
                  >
                    {r.gain > 0
                      ? `✅ +${r.gain.toFixed(0)} € avec Reelo`
                      : '⚠️ Forfait 10% préférable'}
                  </div>
                  <div style={{ fontSize: 11, color: '#4a6070', marginTop: 3 }}>
                    {r.gain > 0
                      ? 'Les frais réels sont plus avantageux.'
                      : `Inférieur au forfait de ${Math.abs(r.gain).toFixed(
                          0
                        )} €.`}
                  </div>
                </div>
              </div>

              {/* Export */}
              <div style={{ padding: '0 16px 16px' }}>
                <button
                  onClick={() => setShowExp((p) => !p)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: 13,
                    marginTop: 4,
                    background: showExp ? '#22c55e18' : '#22c55e',
                    color: showExp ? '#22c55e' : '#000',
                    transition: 'all .2s',
                  }}
                >
                  {showExp ? '▲ Masquer' : '📄 Exporter pour impots.gouv'}
                </button>
                {showExp && (
                  <ExportImpots
                    r={r}
                    sal={sal}
                    vOn={vOn}
                    cv={cv}
                    fuel={fuel}
                    kmV={kmV}
                    jV={jV}
                    tcOn={tcOn}
                    tcAn={tcAn}
                    tc50={tc50}
                    dOn={dOn}
                    kmD={kmD}
                    jD={jD}
                    rOn={rOn}
                    rCo={rCo}
                    rJ={rJ}
                    rAv={rAv}
                    tOn={tOn}
                    tJ={tJ}
                    tMet={tMet}
                    fOn={fOn}
                    fCo={fCo}
                    fDoc={fDoc}
                    div={div}
                  />
                )}
              </div>

              {/* Footer card */}
              <div
                style={{
                  borderTop: '1px solid #1a2535',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <ReeloLogo size={18} />
                <span style={{ fontSize: 10, color: '#2a3a50' }}>
                  Reelo · Barèmes DGFIP 2024 · Indicatif
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        * { box-sizing:border-box }
        input[type=number]::-webkit-inner-spin-button { opacity:.3 }
        select option { background:#090d14 }
        @media(max-width:640px){
          div[style*="grid-template-columns: 1fr 280px"]{ grid-template-columns:1fr !important }
        }
      `}</style>
    </div>
  );
}
