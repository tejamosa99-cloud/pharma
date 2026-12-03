import { useEffect, useState } from "react";
import { MESSAGES, fill } from "./customerMessages.js";
import { tts } from "./lib/tts.js";
import { BRAND } from "./lib/brand.jsx";
import { LANG_NAMES, OUTCOME_TEXT } from "./logic.js";

/** Customer texts in her language. Pharmacist screens stay in English; only this panel is in hers. */
const TEXTS = MESSAGES;
const say = (lang, key, vars) => fill((TEXTS[lang] ?? TEXTS.en)[key] ?? TEXTS.en[key] ?? key, vars);

/**
 * "What the customer sees": the fixed message for the pharmacist's decision, in the customer's language,
 * with ONE big next-step button and a play button that reads it aloud (the browser's own voice).
 */
export default function CustomerSees({ outcome, patient }) {
  const spec = OUTCOME_TEXT[outcome.key];
  const lang = TEXTS[patient.lang] ? patient.lang : "en";
  const text = say(lang, spec.text, outcome.vars);
  const button = say(lang, spec.button);
  const english = say("en", spec.text, outcome.vars);
  const [canSpeak, setCanSpeak] = useState(null);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    let alive = true;
    tts.canSpeak(lang).then((ok) => alive && setCanSpeak(ok)).catch(() => alive && setCanSpeak(false));
    return () => { alive = false; tts.stop(); };
  }, [lang]);

  const play = async () => {
    setSpeaking(true);
    try { await tts.speak(text, { lang, rate: 0.9 }); } catch { setCanSpeak(false); } finally { setSpeaking(false); }
  };

  return (
    <section className="pv-panel cs" aria-label="What the customer sees">
      <h2 className="pv-h2">What the customer sees</h2>
      <div className="cs-row">
        <div className="cs-phone">
          <div className="cs-phone-bar">{BRAND.name}</div>
          <p className="cs-msg" lang={lang}>{text}</p>
          <button type="button" className="cs-btn" lang={lang} tabIndex={-1} aria-disabled="true" title="Shown on the customer's phone">{button}</button>
          <button type="button" className="cs-play" onClick={play} disabled={!canSpeak || speaking}>
            {speaking ? "Speaking…" : "▶ Play"}
          </button>
        </div>
        <div className="cs-notes">
          <p><b>Language:</b> {LANG_NAMES[lang]} (the customer's app language)</p>
          <p><b>In English:</b> {english}</p>
          <p><b>Button:</b> {say("en", spec.button)}</p>
          {canSpeak === false && <p className="pv-muted">This computer has no {LANG_NAMES[lang]} voice, so Play is off. On her phone it is read aloud.</p>}
          <p className="pv-muted">Fixed message for this decision. The pharmacist never types a message to the customer.</p>
        </div>
      </div>
    </section>
  );
}
