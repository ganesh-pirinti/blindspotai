'use client';

import { useMemo, useState } from 'react';

type Finding = { id: string; title: string; severity: 'High' | 'Medium' | 'Low'; category: string; description: string; evidence: string; fix: string; status: 'Needs review' | 'Verified in demo' };

const seedFindings: Finding[] = [
  { id: 'BS-001', title: 'Sensitive action lacks an authorization gate', severity: 'High', category: 'Access control', description: 'A workflow can reach a sensitive tool without an explicit independent authorization check.', evidence: 'Demo rule: tool action is marked sensitive, but no authorization guard is declared in the sample workflow.', fix: 'Enforce server-side authorization immediately before the action. Check the user, resource, scope, and policy on every request.', status: 'Needs review' },
  { id: 'BS-002', title: 'Untrusted content boundary is unclear', severity: 'Medium', category: 'Prompt injection', description: 'Retrieved content may be passed into the model without a clearly defined untrusted-input boundary.', evidence: 'Demo rule: external content is included in the context, but the sample manifest has no explicit trust-boundary marker.', fix: 'Treat retrieved content as data, isolate it from system instructions, and require policy checks before tool calls.', status: 'Needs review' },
  { id: 'BS-003', title: 'Tool permissions may be broader than required', severity: 'Medium', category: 'Excessive agency', description: 'The sample agent has access to capabilities outside the narrow task described in its purpose.', evidence: 'Demo rule: configured tool list contains a write-capable action for a read-only workflow.', fix: 'Apply least privilege: remove unused tools and separate read and write capabilities.', status: 'Needs review' },
];

const sampleManifest = `workflow: customer-support-assistant\ntrust_boundary: external documents are untrusted\ntools:\n  - name: search_orders\n    permission: read\n  - name: issue_refund\n    permission: write\nauthorization_guard: missing\noutput_validation: not_configured`;

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    shield: 'M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z',
    scan: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 12h8M12 8v8',
    check: 'm5 12 4 4L19 6',
    arrow: 'M5 12h14m-6-6 6 6-6 6',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8M8 17h8',
    external: 'M14 3h7v7m0-7L10 14M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
    copy: 'M8 8V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4M4 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z',
  };
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.shield} /></svg>;
}

export default function Home() {
  const [manifest, setManifest] = useState(sampleManifest);
  const [scanned, setScanned] = useState(true);
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState('BS-001');
  const [verified, setVerified] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [showInfo, setShowInfo] = useState(false);

  const findings = useMemo(() => seedFindings.filter(f => `${f.title} ${f.category} ${f.severity}`.toLowerCase().includes(query.toLowerCase())).map(f => verified.includes(f.id) ? { ...f, status: 'Verified in demo' as const } : f), [query, verified]);
  const selected = findings.find(f => f.id === active) || findings[0];
  const highCount = findings.filter(f => f.severity === 'High' && !verified.includes(f.id)).length;

  function runScan() {
    setBusy(true);
    setScanned(false);
    window.setTimeout(() => { setScanned(true); setBusy(false); setActive('BS-001'); }, 650);
  }
  function downloadReport() {
    const report = { project: 'BlindSpot AI Demo', generatedAt: new Date().toISOString(), mode: 'Illustrative local demo; not a real security scan', findings: findings.map(f => ({ ...f, status: verified.includes(f.id) ? 'Verified in demo' : 'Needs review' })) };
    const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = 'blindspot-demo-report.json'; a.click(); URL.revokeObjectURL(url);
  }

  return <main>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="BlindSpot AI home"><span className="brand-mark"><Icon name="shield" /></span><span>BlindSpot<span className="brand-ai"> AI</span><small>SECURITY WORKSPACE</small></span></a>
      <nav><a href="#workspace">Workspace</a><a href="#method">How it works</a><button className="nav-link" onClick={() => setShowInfo(!showInfo)}>About demo</button></nav>
      <a className="top-cta" href="#workspace">Open workspace <Icon name="arrow" /></a>
    </header>

    <section className="hero" id="top">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse-dot" /> AI APPLICATION SECURITY · DEMO</div><h1>Find the risks<br />hiding <em>in plain sight.</em></h1><p className="hero-lede">Discover potential weaknesses in AI workflows, investigate the evidence, and verify fixes before they reach production.</p><div className="hero-actions"><a className="button button-dark" href="#workspace">Explore the demo <Icon name="arrow" /></a><a className="text-link" href="#method">See how it works <span>↘</span></a></div><div className="hero-proof"><span><Icon name="check" /> Evidence-led findings</span><span><Icon name="check" /> Human-approved fixes</span></div></div>
      <div className="hero-visual" aria-label="Illustration of AI workflow security analysis"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="visual-core"><div className="core-shield"><Icon name="shield" /></div><span>BLINDSPOT<br/>ENGINE</span></div><div className="float-card card-risk"><span className="tiny-label">RISK DETECTED</span><strong><i className="risk-dot"/> Missing authorization</strong><small>Access control · High</small></div><div className="float-card card-safe"><span className="safe-check"><Icon name="check"/></span><strong>Fix verified</strong><small>Regression test passed</small></div><div className="visual-caption">INSPECT <b>·</b> TEST <b>·</b> VERIFY</div></div>
    </section>

    {showInfo && <div className="notice info-notice"><strong>Demo mode.</strong> This website uses illustrative sample findings and local interactions. It does not scan uploaded code, call an AI model, or test a live application. <button onClick={() => setShowInfo(false)} aria-label="Dismiss">×</button></div>}

    <section className="stats-row" aria-label="Demo overview"><div><span className="stat-number">03</span><span className="stat-label">Sample findings</span></div><div><span className="stat-number">04</span><span className="stat-label">Analysis stages</span></div><div><span className="stat-number">01</span><span className="stat-label">Evidence report</span></div><div className="stats-note"><span className="status-indicator"/> Interactive prototype <span className="muted">· illustrative data</span></div></section>

    <section className="workspace-section" id="workspace">
      <div className="section-heading"><div><div className="eyebrow">THE WORKSPACE</div><h2>Security, with receipts.</h2><p>Review a sample AI workflow, inspect findings, and walk through a verification step.</p></div><button className="button button-outline" onClick={downloadReport}><Icon name="file"/> Export report</button></div>
      <div className="workspace-grid">
        <aside className="panel input-panel"><div className="panel-heading"><div><span className="panel-kicker">01 / INPUT</span><h3>Workflow manifest</h3></div><span className="file-pill"><Icon name="file"/> YAML</span></div><p className="panel-desc">A sample configuration used to demonstrate the analysis flow.</p><textarea aria-label="Sample workflow manifest" spellCheck={false} value={manifest} onChange={e => { setManifest(e.target.value); setScanned(false); }} /><div className="input-footer"><span><span className="status-indicator muted-dot"/> Local sample input</span><button className="inline-button" onClick={() => { setManifest(sampleManifest); setScanned(true); }}>Reset sample</button></div><button className="button button-dark scan-button" onClick={runScan} disabled={busy}><Icon name="scan"/>{busy ? 'Analyzing sample…' : 'Run demo analysis'} <Icon name="arrow"/></button><p className="fine-print">Demo rules only. No files leave your browser.</p></aside>

        <section className="panel findings-panel"><div className="panel-heading"><div><span className="panel-kicker">02 / FINDINGS</span><h3>Potential blind spots</h3></div><span className={`scan-state ${scanned ? 'state-ready' : 'state-wait'}`}><i/> {busy ? 'Running' : scanned ? 'Demo results' : 'Input changed'}</span></div><div className="findings-toolbar"><label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Filter findings" aria-label="Filter findings" /></label><span className="count-label">{findings.length} findings</span></div><div className="finding-list">{findings.map(f => <button key={f.id} className={`finding-item ${active === f.id ? 'finding-active' : ''}`} onClick={() => setActive(f.id)}><span className={`severity-mark severity-${f.severity.toLowerCase()}`}>{f.severity === 'High' ? '!' : f.severity === 'Medium' ? '◇' : '·'}</span><span className="finding-main"><strong>{f.title}</strong><small>{f.id} <b>·</b> {f.category}</small></span><span className={`severity-text severity-text-${f.severity.toLowerCase()}`}>{f.severity}</span><span className="chevron">›</span></button>)}{findings.length === 0 && <div className="empty-state">No findings match that filter.</div>}</div><div className="finding-footer"><span><b>{highCount}</b> high severity items need review</span><span>Illustrative results</span></div></section>

        <section className="panel detail-panel"><div className="panel-heading"><div><span className="panel-kicker">03 / INVESTIGATE</span><h3>Finding details</h3></div><span className="detail-id">{selected?.id || '—'}</span></div>{selected ? <><div className="detail-title-row"><span className={`severity-mark severity-${selected.severity.toLowerCase()}`}>{selected.severity === 'High' ? '!' : '◇'}</span><div><span className={`severity-text severity-text-${selected.severity.toLowerCase()}`}>{selected.severity} severity</span><h4>{selected.title}</h4></div></div><div className="detail-block"><span className="detail-label">WHY IT MATTERS</span><p>{selected.description}</p></div><div className="evidence-block"><span className="detail-label"><Icon name="file"/> SAMPLE EVIDENCE</span><p>{selected.evidence}</p></div><div className="detail-block fix-block"><span className="detail-label">SUGGESTED NEXT STEP</span><p>{selected.fix}</p></div><div className="detail-actions"><button className="button button-outline" onClick={() => { navigator.clipboard?.writeText(`${selected.title}\nEvidence: ${selected.evidence}\nSuggested fix: ${selected.fix}`); }}> <Icon name="copy"/> Copy details</button><button className={`button ${verified.includes(selected.id) ? 'button-verified' : 'button-dark'}`} onClick={() => setVerified(v => v.includes(selected.id) ? v.filter(id => id !== selected.id) : [...v, selected.id])}><Icon name="check"/>{verified.includes(selected.id) ? 'Demo verified' : 'Mark demo verified'}</button></div><p className="fine-print verification-note">Marking verified is a UI demonstration only. No security test is actually executed.</p></> : <div className="empty-state">Choose a finding to view its details.</div>}</section>
      </div>
      <div className="demo-disclaimer"><span className="disclaimer-icon">i</span><p><strong>What this demo proves:</strong> the review interface, finding navigation, illustrative remediation workflow, and report export. <strong>What it does not prove:</strong> real vulnerability detection, model integration, sandbox execution, or successful security remediation.</p></div>
    </section>

    <section className="method-section" id="method"><div className="section-heading"><div><div className="eyebrow">THE METHOD</div><h2>From suspicion to evidence.</h2><p>A transparent workflow keeps the developer in control at every stage.</p></div></div><div className="method-grid"><article><span className="method-number">01</span><div className="method-icon"><Icon name="scan"/></div><h3>Inspect</h3><p>Review supported code, configuration, and tool permissions.</p><span className="method-tag">Identify risk</span></article><article><span className="method-number">02</span><div className="method-icon"><span>⌕</span></div><h3>Reproduce</h3><p>Run controlled scenarios to establish observable failure conditions.</p><span className="method-tag">Gather evidence</span></article><article><span className="method-number">03</span><div className="method-icon"><Icon name="file"/></div><h3>Remediate</h3><p>Review targeted fixes and keep consequential changes under human control.</p><span className="method-tag">Human approval</span></article><article><span className="method-number">04</span><div className="method-icon"><Icon name="check"/></div><h3>Verify</h3><p>Rerun relevant tests and record pass, fail, or unknown outcomes.</p><span className="method-tag">Prove the fix</span></article></div></section>

    <section className="closing-cta"><div><div className="eyebrow">BUILD WITH CONFIDENCE</div><h2>Don’t just patch it.<br/><em>Prove it’s fixed.</em></h2><p>Security recommendations are a starting point. Evidence and repeatable tests build confidence.</p></div><a href="#workspace" className="button button-light">Try the interactive demo <Icon name="arrow"/></a></section>
    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark"><Icon name="shield"/></span><span>BlindSpot<span className="brand-ai"> AI</span><small>FIND. FIX. FORTIFY.</small></span></a><span>AI application security, made inspectable.</span><span>Prototype demonstration · Not a production security scanner</span></footer>
  </main>;
}
