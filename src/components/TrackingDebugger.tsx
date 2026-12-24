import { useRef, useState } from "react";
import { Activity, X } from "lucide-react";
import { events, resetLog, utm } from "../utils/tracking";
export function TrackingDebugger() {
  const [log, setLog] = useState(events.slice());
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="plain"
        onClick={() => {
          setLog(events.slice());
          dialog.current?.showModal();
        }}
      >
        <Activity size={17} />
        Simulasi Tracking Log
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="log"
        className="rounded-3xl p-6 w-[480px] text-ink backdrop:bg-slate-950/50"
      >
        <div className="row">
          <h2 id="log" className="text-xl">
            Simulasi Tracking Log
          </h2>
          <button
            className="plain w-12"
            aria-label="Tutup"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <p className="my-4">Riwayat simulasi di tab ini.</p>
        {Object.entries(utm).map(([k, v]) => (
          <div key={k} className="row break-all">
            <b>{k}</b>
            <span>{v || "—"}</span>
          </div>
        ))}
        <button
          className="plain mt-3"
          onClick={() => {
            resetLog();
            setLog([]);
          }}
        >
          Reset Log
        </button>
        {!log.length && <p role="status">Log simulasi kosong.</p>}
        <ol className="mt-3 text-left">
          {log.map((e, i) => (
            <li key={i} className="py-3 border-t break-all">
              <b className="text-brand">{e.event}</b>
              <time className="block text-sm" dateTime={e.time}>
                {new Date(e.time).toLocaleString("id-ID")}
              </time>
              <p>Payload {JSON.stringify(e.payload)}</p>
              <p>UTM {JSON.stringify(e.utm)}</p>
            </li>
          ))}
        </ol>
      </dialog>
    </>
  );
}
