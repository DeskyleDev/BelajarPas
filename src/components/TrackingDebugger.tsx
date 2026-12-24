import { useRef, useState } from "react";
import { Activity, X } from "lucide-react";
import { events, utm } from "../utils/tracking";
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
        <p className="my-4">Hanya di tab ini. Tidak ada data yang dikirim.</p>
        {Object.entries(utm).map(([k, v]) => (
          <div key={k} className="row break-all">
            <b>{k}</b>
            <span>{v || "—"}</span>
          </div>
        ))}
        <ol className="mt-6">
          {log.map((e, i) => (
            <li key={i} className="row py-3 border-t">
              <div>
                <b className="text-brand">{e.event}</b>
                <p>{e.content_name}</p>
              </div>
              {e.time}
            </li>
          ))}
        </ol>
      </dialog>
    </>
  );
}
