"use client";

import { useState } from "react";
import { verifyChain } from "../lib/api";

export default function ChainVerifyPanel() {
  const [verifyResult, setVerifyResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [simulateTamper, setSimulateTamper] = useState(false);
  const [selectedBlockIndex, setSelectedBlockIndex] = useState(null);

  const handleVerify = async () => {
    setIsVerifying(true);
    setVerifyResult(null);
    setErrorMsg(null);
    setSelectedBlockIndex(null);

    try {
      const result = await verifyChain(simulateTamper);
      setVerifyResult(result);
      const checked = Array.isArray(result?.checked_blocks)
        ? result.checked_blocks
        : [];
      const failedIdx = result?.tamperedBlock ?? result?.tampered_block;
      if (failedIdx != null) {
        setSelectedBlockIndex(failedIdx);
      } else if (checked.length > 0) {
        setSelectedBlockIndex(checked[checked.length - 1].index);
      }
    } catch (err) {
      setErrorMsg(err.message || "Failed to connect to backend server");
    } finally {
      setIsVerifying(false);
    }
  };

  const checkedBlocks = Array.isArray(verifyResult?.checked_blocks)
    ? verifyResult.checked_blocks
    : [];
  const totalBlocks = verifyResult?.total_blocks ?? checkedBlocks.length;
  const tamperedBlockIdx =
    verifyResult?.tamperedBlock ?? verifyResult?.tampered_block;
  const activeBlock =
    checkedBlocks.find((b) => b.index === selectedBlockIndex) ||
    checkedBlocks.find((b) => b.index === tamperedBlockIdx) ||
    checkedBlocks[checkedBlocks.length - 1] ||
    null;

  const shortenHash = (h) =>
    h && h.length > 18 ? `${h.slice(0, 12)}...${h.slice(-8)}` : h || "N/A";

  const shortenEmailHash = (h) =>
    h && h.length > 10 ? `${h.slice(0, 6)}...${h.slice(-4)}` : h || "N/A";

  return (
    <section className="px-4 mt-16 md:mt-24 animate-fade-up-delay-3">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] font-medium bg-white/[0.04] border border-white/[0.06] text-[#94a3b8] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Integrity Check
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Chain Verification
            </span>
          </h2>
        </div>

        {/* Double-bezel card */}
        <div className="p-1.5 md:p-2 rounded-[2rem] bg-white/[0.02] border border-white/[0.06]">
          <div className="rounded-[calc(2rem-0.375rem)] bg-white/[0.03] p-6 md:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Verify button */}
              <button
                onClick={handleVerify}
                disabled={isVerifying}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/15 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isVerifying ? (
                  <>
                    <svg
                      className="animate-spin-slow w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="opacity-20"
                      />
                      <path
                        d="M12 2a10 10 0 0 1 10 10"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <span>Verify Chain Integrity</span>
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105">
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    </span>
                  </>
                )}
              </button>

              {/* Simulate Tampering toggle */}
              <button
                onClick={() => setSimulateTamper((prev) => !prev)}
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-medium border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${
                  simulateTamper
                    ? "bg-red-500/10 border-red-500/25 text-red-400"
                    : "bg-white/[0.03] border-white/[0.06] text-[#94a3b8] hover:border-white/[0.12] hover:text-[#f8fafc]"
                }`}
              >
                {/* Toggle pill */}
                <span
                  className={`relative inline-flex h-5 w-9 rounded-full transition-colors duration-300 ${
                    simulateTamper ? "bg-red-500/30" : "bg-white/[0.08]"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      simulateTamper
                        ? "translate-x-4 bg-red-400"
                        : "translate-x-0 bg-[#64748b]"
                    }`}
                  />
                </span>
                Simulate Tampering
              </button>
            </div>

            {/* Verification result */}
            {verifyResult && (
              <div className="mt-6 space-y-4 animate-fade-up">
                {/* Summary banner */}
                <div
                  className={`rounded-2xl px-6 py-4 border ${
                    verifyResult.valid
                      ? "bg-emerald-500/8 border-emerald-500/20"
                      : "bg-red-500/8 border-red-500/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">
                      {verifyResult.valid ? "✅" : "❌"}
                    </span>
                    <div>
                      <div
                        className={`text-sm font-bold ${
                          verifyResult.valid
                            ? "text-emerald-400"
                            : "text-red-400"
                        }`}
                      >
                        {verifyResult.valid
                          ? "Chain Verified: No Tampering Detected"
                          : `Tampering Detected in Block #${tamperedBlockIdx}`}
                      </div>
                      <div className="text-xs text-[#64748b] mt-1">
                        {verifyResult.valid
                          ? "All block hashes match their contents and link to their predecessors."
                          : verifyResult.reason === "broken_link"
                          ? "Link mismatch found: previous_hash does not match the preceding block's hash."
                          : "Hash mismatch found: recomputed SHA-256 does not match the stored block hash."}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Block Status Strip */}
                {checkedBlocks.length > 0 && (
                  <div className="rounded-2xl bg-black/20 border border-white/[0.06] p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#94a3b8] font-medium">
                        Chain Inspection ({totalBlocks} block{totalBlocks === 1 ? "" : "s"}
                        {totalBlocks > checkedBlocks.length
                          ? `, showing latest ${checkedBlocks.length}`
                          : ""}
                        )
                      </span>
                      <span className="text-[11px] text-[#64748b]">
                        Click a block to inspect hashes
                      </span>
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto py-2 px-1">
                      {checkedBlocks.map((block, idx) => {
                        const isSelected = activeBlock?.index === block.index;
                        const isTampered =
                          block.status === "tampered" ||
                          block.status === "broken_link";
                        const isUnchecked = block.status === "unchecked";

                        const pillStyle = isTampered
                          ? isSelected
                            ? "bg-red-500 border-red-300 text-white shadow-lg shadow-red-500/30 ring-2 ring-red-300/80 scale-105"
                            : "bg-red-500/15 border-red-500/40 text-red-300 hover:bg-red-500/25"
                          : isUnchecked
                          ? isSelected
                            ? "bg-slate-200 border-white text-slate-950 shadow-lg ring-2 ring-white/70 scale-105"
                            : "bg-white/[0.03] border-white/[0.08] text-[#64748b] hover:border-white/25 hover:text-[#cbd5e1]"
                          : isSelected
                          ? "bg-emerald-500 border-emerald-200 text-slate-950 shadow-lg shadow-emerald-500/30 ring-2 ring-emerald-300/80 scale-105"
                          : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20";

                        return (
                          <div
                            key={block.index}
                            className="flex items-center gap-2 shrink-0"
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedBlockIndex(block.index)}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${pillStyle}`}
                            >
                              #{block.index}{" "}
                              {isTampered ? "✗" : isUnchecked ? "…" : "✓"}
                            </button>
                            {idx < checkedBlocks.length - 1 && (
                              <span
                                className={`text-xs ${
                                  isTampered || isUnchecked
                                    ? "text-red-400/60"
                                    : "text-emerald-400/60"
                                }`}
                              >
                                →
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Visual Proof Card: Hash comparison & Tampered Field Diff */}
                {activeBlock && (
                  <div className="rounded-2xl bg-black/20 border border-white/[0.06] p-4 md:p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#f8fafc]">
                        Block #{activeBlock.index} Proof
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full font-semibold border ${
                          activeBlock.status === "valid"
                            ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400"
                            : activeBlock.status === "unchecked"
                            ? "bg-white/[0.04] border-white/[0.08] text-[#94a3b8]"
                            : "bg-red-500/10 border-red-500/25 text-red-400"
                        }`}
                      >
                        {activeBlock.status === "valid"
                          ? "Integrity Match"
                          : activeBlock.status === "unchecked"
                          ? "Stopped Earlier"
                          : activeBlock.status === "broken_link"
                          ? "Broken Link"
                          : "Hash Mismatch"}
                      </span>
                    </div>

                    {/* Tampered field diff (shown on simulated tamper block) */}
                    {activeBlock.index === tamperedBlockIdx &&
                      verifyResult.originalPrediction && (
                        <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 flex flex-wrap items-center gap-2 text-xs">
                          <span className="text-[#94a3b8] font-medium">
                            Tampered field:
                          </span>
                          <code className="text-[#f8fafc] font-mono">
                            prediction:
                          </code>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono line-through">
                            {String(verifyResult.originalPrediction).toUpperCase()}
                          </span>
                          <span className="text-[#64748b]">→</span>
                          <span className="px-2 py-0.5 rounded bg-red-500/25 text-red-300 font-mono font-semibold">
                            {String(activeBlock.prediction).toUpperCase()}
                          </span>
                        </div>
                      )}

                    {/* Email Hash (matches the Audit Log column) */}
                    {activeBlock.email_hash && (
                      <div className="rounded-xl p-3 bg-violet-500/[0.05] border border-violet-500/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-[11px]">
                        <span className="text-[#94a3b8]">
                          Email Hash{" "}
                          <span className="text-[#64748b]">
                            (same as Audit Log):
                          </span>
                        </span>
                        <code
                          className="font-mono text-violet-300"
                          title={activeBlock.email_hash}
                        >
                          {shortenEmailHash(activeBlock.email_hash)}
                        </code>
                      </div>
                    )}

                    {/* Stored vs Recomputed Block Hash */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div
                        className={`rounded-xl p-3 border ${
                          activeBlock.hash_match
                            ? "bg-emerald-500/[0.04] border-emerald-500/20"
                            : "bg-red-500/[0.06] border-red-500/25"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] uppercase tracking-[0.12em] text-[#94a3b8]">
                            Stored Block Hash
                          </span>
                          <span
                            className={`text-[10px] font-semibold ${
                              activeBlock.hash_match
                                ? "text-emerald-400"
                                : "text-red-400"
                            }`}
                          >
                            {activeBlock.hash_match ? "MATCH" : "MISMATCH"}
                          </span>
                        </div>
                        <code
                          className="block text-[11px] font-mono text-[#e2e8f0] break-all"
                          title={activeBlock.stored_hash}
                        >
                          {shortenHash(activeBlock.stored_hash)}
                        </code>
                      </div>

                      <div
                        className={`rounded-xl p-3 border ${
                          activeBlock.hash_match
                            ? "bg-emerald-500/[0.04] border-emerald-500/20"
                            : "bg-red-500/[0.06] border-red-500/25"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] uppercase tracking-[0.12em] text-[#94a3b8]">
                            Recomputed Block Hash
                          </span>
                          <span
                            className={`text-[10px] font-semibold ${
                              activeBlock.hash_match
                                ? "text-emerald-400"
                                : "text-red-400"
                            }`}
                          >
                            SHA-256
                          </span>
                        </div>
                        <code
                          className="block text-[11px] font-mono text-[#e2e8f0] break-all"
                          title={activeBlock.recomputed_hash}
                        >
                          {shortenHash(activeBlock.recomputed_hash)}
                        </code>
                      </div>
                    </div>

                    {/* Previous Hash link check */}
                    <div className="rounded-xl p-3 bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px]">
                      <div className="min-w-0">
                        <span className="text-[#94a3b8]">
                          Link to Block #{activeBlock.index - 1}:{" "}
                        </span>
                        <code
                          className="font-mono text-[#cbd5e1]"
                          title={activeBlock.previous_hash}
                        >
                          {shortenHash(activeBlock.previous_hash)}
                        </code>
                      </div>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.1em] shrink-0 ${
                          activeBlock.link_match
                            ? "text-emerald-400"
                            : "text-red-400"
                        }`}
                      >
                        {activeBlock.link_match
                          ? "Link Valid ✓"
                          : "Link Broken ✗"}
                      </span>
                    </div>

                    {verifyResult.originalPrediction && (
                      <div className="text-[11px] text-[#64748b]">
                        Simulated in memory only. The saved chain was automatically restored. Turn off{" "}
                        <span className="text-[#94a3b8]">Simulate Tampering</span> and verify again to confirm.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Backend connection error */}
            {errorMsg && (
              <div className="mt-6 rounded-2xl px-6 py-4 border bg-amber-500/10 border-amber-500/20 animate-fade-up">
                <div className="flex items-center gap-3">
                  <span className="text-xl">⚠️</span>
                  <div>
                    <div className="text-sm font-bold text-amber-400">
                      Verification unavailable
                    </div>
                    <div className="text-xs text-[#94a3b8] mt-1">
                      {errorMsg}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
