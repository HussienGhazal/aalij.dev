import React, { useState, useRef, useEffect } from 'react';
import { Wifi, WifiOff, Plus, RotateCcw, Database, Server, Check, Clock, ArrowRight } from 'lucide-react';

export default function OfflineSyncPlayground({ lang, t }) {
  const [online, setOnline] = useState(true);
  const [items, setItems] = useState([]);
  const [syncing, setSyncing] = useState(false);
  const nextIdRef = useRef(1);
  const timerRef = useRef(null);
  const pg = t.playground;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const flushQueue = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setItems((prev) => prev.map((it) => ({ ...it, status: 'synced' })));
      setSyncing(false);
      return;
    }

    setSyncing(true);
    timerRef.current = setInterval(() => {
      setItems((prev) => {
        const idx = prev.findIndex((it) => it.status === 'pending' || it.status === 'sending');
        if (idx === -1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setSyncing(false);
          return prev;
        }
        const next = [...prev];
        if (next[idx].status === 'pending') {
          next[idx] = { ...next[idx], status: 'sending' };
        } else {
          next[idx] = { ...next[idx], status: 'synced' };
        }
        return next;
      });
    }, 260);
  };

  const handleToggleConnection = () => {
    const nextOnline = !online;
    setOnline(nextOnline);
    if (nextOnline) {
      flushQueue();
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setSyncing(false);
      setItems((prev) =>
        prev.map((it) => (it.status === 'sending' ? { ...it, status: 'pending' } : it))
      );
    }
  };

  const handleQueueWrite = () => {
    const num = String(nextIdRef.current++).padStart(2, '0');
    const newOp = {
      id: `op_${num}`,
      key: `idem_${num}_${Math.random().toString(36).slice(2, 5)}`,
      status: 'pending'
    };
    setItems((prev) => {
      const updated = [...prev.slice(-4), newOp];
      return updated;
    });
    if (online && !syncing) {
      setTimeout(() => flushQueue(), 120);
    }
  };

  const handleReset = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setSyncing(false);
    setOnline(true);
    setItems([]);
    nextIdRef.current = 1;
  };

  const pendingItems = items.filter((it) => it.status !== 'synced');
  const syncedItems = items.filter((it) => it.status === 'synced');

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Header & Controls */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-ink">{pg.title}</h4>
            <p className="text-xs text-ink-muted mt-0.5">{pg.subtitle}</p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
              syncing
                ? 'bg-cure/10 text-cure border-cure/30'
                : online
                ? 'bg-cure/10 text-cure border-cure/25'
                : 'bg-symptom/10 text-symptom border-symptom/30'
            }`}
            aria-live="polite"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                online ? 'bg-cure' : 'bg-symptom'
              }`}
            />
            <span>{syncing ? pg.statusSyncing : online ? pg.statusOnline : pg.statusOffline}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleConnection}
            className={`inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[36px] px-3.5 rounded-lg text-xs font-semibold border transition-colors ${
              online
                ? 'bg-surface border-line-strong text-ink hover:border-symptom/50 hover:text-symptom'
                : 'bg-cure text-cure-ink border-cure hover:opacity-90'
            }`}
          >
            {online ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
            <span>{online ? pg.goOffline : pg.reconnect}</span>
          </button>

          <button
            type="button"
            onClick={handleQueueWrite}
            className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[36px] px-3.5 rounded-lg text-xs font-semibold bg-ink text-canvas hover:opacity-90 transition-opacity"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{pg.queueWrite}</span>
          </button>

          {items.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 min-h-[44px] lg:min-h-[36px] px-3 rounded-lg text-xs font-medium text-ink-muted hover:text-ink border border-line bg-surface transition-colors"
              aria-label={pg.reset}
            >
              <RotateCcw className="w-3 h-3" />
              <span>{pg.reset}</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Two-Node Pipeline */}
      <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-stretch flex-1 min-h-[190px]">
        {/* Local SQLite Outbox */}
        <div className="sm:col-span-5 rounded-xl bg-canvas border border-line p-3 flex flex-col">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-line">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink">
              <Database className="w-3.5 h-3.5 text-cure" />
              <span>{pg.localOutbox}</span>
            </span>
            <span className="font-mono-code text-[11px] font-semibold text-symptom tabular-nums">
              {pendingItems.length}
            </span>
          </div>
          <div className="flex-1 space-y-1.5">
            {pendingItems.length === 0 ? (
              <p className="text-[11px] text-ink-muted leading-relaxed pt-2" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {pg.emptyOutbox}
              </p>
            ) : (
              pendingItems.map((op) => (
                <div
                  key={op.id}
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] border font-mono-code transition-colors ${
                    op.status === 'sending'
                      ? 'bg-cure/10 border-cure/35 text-cure'
                      : 'bg-symptom/10 border-symptom/25 text-symptom'
                  }`}
                >
                  <span className="font-semibold">{op.id}</span>
                  <span className="inline-flex items-center gap-1 text-[10px]">
                    <Clock className="w-3 h-3" />
                    {op.status === 'sending' ? pg.sending : pg.pending}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Connector Pipe */}
        <div className="sm:col-span-1 flex sm:flex-col items-center justify-center gap-1 py-1">
          <div
            className={`h-0.5 w-10 sm:w-full rounded-full transition-colors ${
              online ? 'bg-cure/60' : 'bg-symptom/40 border-t border-dashed border-symptom'
            }`}
          />
          <ArrowRight
            className={`w-4 h-4 rotate-90 sm:rotate-0 transition-colors ${
              syncing ? 'text-cure packet-flow' : online ? 'text-cure' : 'text-symptom/50'
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Go 1.22 Server */}
        <div className="sm:col-span-5 rounded-xl bg-canvas border border-line p-3 flex flex-col">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-line">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink">
              <Server className="w-3.5 h-3.5 text-cure" />
              <span>{pg.serverLabel}</span>
            </span>
            <span className="font-mono-code text-[11px] font-semibold text-cure tabular-nums">
              {syncedItems.length}
            </span>
          </div>
          <div className="flex-1 space-y-1.5">
            {syncedItems.length === 0 ? (
              <p className="text-[11px] text-ink-muted leading-relaxed pt-2" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {pg.emptyServer}
              </p>
            ) : (
              syncedItems.map((op) => (
                <div
                  key={op.id}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] border bg-cure/10 border-cure/25 text-cure font-mono-code"
                >
                  <span className="font-semibold">{op.id}</span>
                  <span className="inline-flex items-center gap-1 text-[10px]">
                    <Check className="w-3 h-3" />
                    200 OK
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bottom verification strip */}
      <div
        dir="ltr"
        className="pt-2.5 border-t border-line flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-code text-ink-muted"
      >
        <span>MIT · Go 1.22 · Pure Dart · BLoC/Cubit</span>
        <span className="text-cure font-semibold">Idempotent Replay ✓</span>
      </div>
    </div>
  );
}
