import React, { useState } from 'react';
import { Cpu, Globe2, KeyRound, Play } from 'lucide-react';
import {
  buildDhruvaTranslationPayload,
  buildUlcaConfigPayload,
  DHRUVA_INFERENCE_URL,
  EXTENDED_BHASHINI_LANGUAGES,
  ULCA_PIPELINE_CONFIG_URL
} from '../lib/bhashini';
import type { BhashiniConfig, BhashiniTrace, LangCode } from '../types';

interface Props {
  lang: LangCode;
  config: BhashiniConfig;
  traces: BhashiniTrace[];
  onSaveConfig: (next: BhashiniConfig) => void;
  onRunSampleTrace: (lang: LangCode, phrase: string) => void;
}

export const BhashiniConsoleView: React.FC<Props> = ({
  lang,
  config,
  traces,
  onSaveConfig,
  onRunSampleTrace
}) => {
  const [draft, setDraft] = useState<BhashiniConfig>(config);
  const [savedNotice, setSavedNotice] = useState(false);

  const sampleUlca = buildUlcaConfigPayload(lang, 'en');
  const sampleDhruva = buildDhruvaTranslationPayload(
    lang === 'kok'
      ? 'म्हजी DSSS पेन्शन दोन म्हयन्यां पासून येवक ना'
      : 'My DSSS pension has not come for two months',
    lang,
    'en'
  );

  return (
    <div className="ops-shell">
      <div style={{ marginBottom: 18 }}>
        <span className="badge badge-navy">BHASHINI ULCA &amp; Dhruva Language Pipeline</span>
        <h1 style={{ margin: '8px 0 4px', fontSize: '1.65rem' }}>
          BHASHINI Multilingual ASR, NMT &amp; TTS Integration Console
        </h1>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem' }}>
          Two-stage BHASHINI integration (ULCA pipeline config discovery + Dhruva inference compute) with seamless offline-resilient hybrid fallback for zero-downtime senior access.
        </p>
      </div>

      <div className="two-col">
        {/* Udyat Live API Configuration */}
        <section className="card">
          <h2 className="section-heading">
            <KeyRound size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            BHASHINI Udyat API Credentials (Live-Key Ready)
          </h2>
          <p className="section-sub">
            Zero code changes needed when Udyat API keys are provisioned in Stage 02: switch to Live Udyat mode and enter your keys below (stored only in browser session memory).
          </p>

          <label htmlFor="bh-mode" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            Execution Mode
          </label>
          <select
            id="bh-mode"
            className="select-field"
            value={draft.mode}
            onChange={(e) => setDraft({ ...draft, mode: e.target.value as BhashiniConfig['mode'] })}
          >
            <option value="hybrid-demo">Hybrid Offline-Resilient Mode (No Key Required)</option>
            <option value="live-udyat">Live BHASHINI Dhruva Udyat API Mode</option>
          </select>

          <label htmlFor="bh-uid" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            ULCA User ID
          </label>
          <input
            id="bh-uid"
            className="input-field"
            placeholder="Provisioned via dashboard.bhashini.co.in"
            value={draft.userId}
            onChange={(e) => setDraft({ ...draft, userId: e.target.value })}
          />

          <label htmlFor="bh-inf" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            Dhruva Inference Authorization Key
          </label>
          <input
            id="bh-inf"
            type="password"
            className="input-field"
            placeholder="Raw Dhruva Authorization header key"
            value={draft.inferenceApiKey}
            onChange={(e) => setDraft({ ...draft, inferenceApiKey: e.target.value })}
          />

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onSaveConfig(draft);
                setSavedNotice(true);
                window.setTimeout(() => setSavedNotice(false), 3000);
              }}
            >
              Save BHASHINI Settings
            </button>
            <button
              type="button"
              className="btn btn-accent"
              onClick={() =>
                onRunSampleTrace('kok', 'म्हजी DSSS पेन्शन दोन म्हयन्यां पासून येवक ना')
              }
              data-testid="run-bhashini-test-btn"
            >
              <Play size={18} /> Test Konkani (gom) Pipeline
            </button>
          </div>
          {savedNotice && (
            <p style={{ margin: '10px 0 0', color: 'var(--green)', fontWeight: 700 }}>
              BHASHINI pipeline configuration updated.
            </p>
          )}
        </section>

        {/* Live Telemetry & Trace Log */}
        <section className="card">
          <h2 className="section-heading">
            <Cpu size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Live Pipeline Execution Traces ({traces.length})
          </h2>
          {traces.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>
              Speak or tap any sample phrase in the Senior App (or click Test Konkani Pipeline) to inspect real-time ASR -&gt; NMT -&gt; Intent -&gt; TTS traces.
            </p>
          ) : (
            traces.slice(0, 6).map((tr) => (
              <div
                key={tr.id}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  background: 'var(--surface-soft)',
                  marginBottom: 8,
                  fontSize: '0.84rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
                  <strong>
                    {tr.id} ({tr.sourceLang} [{tr.bhashiniLangCode}])
                  </strong>
                  <span className="badge badge-green">
                    {tr.mode} | {tr.latencyMs}ms
                  </span>
                </div>
                <div style={{ marginTop: 4 }}>
                  <strong>Input:</strong> {tr.inputPreview}
                </div>
                <div style={{ color: 'var(--muted)' }}>
                  <strong>Normalized Intent:</strong> {tr.normalizedEnglish}
                </div>
              </div>
            ))
          )}
        </section>
      </div>

      {/* Exact Official API Payloads */}
      <div className="two-col">
        <section className="card">
          <h3 className="section-heading">Stage 1: ULCA Pipeline Discovery Payload</h3>
          <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: 'var(--muted)' }}>
            POST {ULCA_PIPELINE_CONFIG_URL}
          </p>
          <pre className="code-block">{JSON.stringify(sampleUlca, null, 2)}</pre>
        </section>

        <section className="card">
          <h3 className="section-heading">Stage 2: Dhruva Pipeline Compute Payload</h3>
          <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: 'var(--muted)' }}>
            POST {DHRUVA_INFERENCE_URL}
          </p>
          <pre className="code-block">{JSON.stringify(sampleDhruva, null, 2)}</pre>
        </section>
      </div>

      {/* 22-Language Scalability Strip */}
      <section className="card card-soft">
        <h3 className="section-heading">
          <Globe2 size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          Pan-India 22-Language BHASHINI Readiness
        </h3>
        <p className="section-sub">
          Goa Launch Priority: Konkani (gom), Marathi (mr), Hindi (hi), English (en), Kannada (kn) - seamlessly extensible across all 22 Eighth Schedule Indian languages via BHASHINI Dhruva service IDs.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {EXTENDED_BHASHINI_LANGUAGES.map((l) => (
            <span key={l} className="badge badge-navy">
              {l}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
