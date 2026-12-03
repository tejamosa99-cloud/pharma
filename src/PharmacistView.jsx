import { useEffect, useState } from "react";
import { BRAND, LogoMark } from "./lib/brand.jsx";
import { PHARMACIST } from "./scenarios.js";
import { resetPharmacistDemo, useStore } from "./store.js";
import Queue from "./Queue.jsx";
import OrderScreen from "./OrderScreen.jsx";

/**
 * Pharmacist view (demo): what the pharmacist sees and does when an order comes in.
 * Screens are chosen by the address hash, so the browser's Back button works:
 *   #/queue/first   #/queue/reorders   #/order/<id>
 */
function parseHash() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/");
  if (parts[0] === "order" && parts[1]) return { screen: "order", id: decodeURIComponent(parts[1]) };
  return { screen: "queue", tab: parts[1] === "reorders" ? "reorders" : "first" };
}

const go = (hash) => { window.location.hash = hash; };

function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const on = () => { setRoute(parseHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

/** Re-render every 30 s so "waiting 4 min" stays current. */
function useNow(ms = 30_000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), ms); return () => clearInterval(id); }, [ms]);
  return now;
}

export default function PharmacistView() {
  const route = useRoute();
  const state = useStore();
  const now = useNow();
  const [lastTab, setLastTab] = useState("first");
  useEffect(() => { if (route.screen === "queue") setLastTab(route.tab); }, [route]);

  const reset = () => {
    if (!window.confirm("Reset the demo? The queue, saved prescriptions and activity go back to the seeded state.")) return;
    resetPharmacistDemo();
    go(`#/queue/${lastTab}`);
  };

  const order = route.screen === "order" ? state.orders.find((o) => o.id === route.id) : null;

  return (
    <div className="pv">
      <header className="pv-top">
        <a className="pv-brand" href="#/queue/first" aria-label="Pharmacist view: queue">
          <LogoMark size={34} />
          <span>
            <b>{BRAND.name} – Pharmacist view</b>
            <small>{BRAND.concept}</small>
          </span>
        </a>
        <div className="pv-top-right">
          <span className="pv-me" title={`Reg. ${PHARMACIST.regNo}`}>{PHARMACIST.name} · {PHARMACIST.role}</span>
          <button type="button" className="pv-btn pv-btn-ghost" onClick={reset}>Reset demo</button>
        </div>
      </header>
      <p className="pv-demo-band" role="note">Demo data – not real prescriptions</p>

      <main className="pv-main">
        {route.screen === "queue" && <Queue state={state} tab={route.tab} now={now} />}
        {route.screen === "order" && (order
          ? <OrderScreen order={order} state={state} now={now} />
          : <div className="pv-empty"><p>This order is not in the queue any more (the demo may have been reset).</p><a className="pv-btn" href={`#/queue/${lastTab}`}>Back to the queue</a></div>)}
      </main>
    </div>
  );
}

