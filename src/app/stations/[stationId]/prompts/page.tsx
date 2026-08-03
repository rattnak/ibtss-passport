"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, Copy, Info, PlayCircle } from "lucide-react";
import { getStation } from "@/lib/stations";
import { Footer } from "@/components/Footer";

const STATION_COLORS = [
  { color: "#1E7167", bg: "rgba(42,157,143,0.12)" },
  { color: "#A34A28", bg: "rgba(194,96,58,0.12)" },
  { color: "#5B4390", bg: "rgba(107,79,160,0.12)" },
];

function PromptBlock({ label, prompt }: { label: string; prompt: string }) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [prompt]);

  return (
    <div style={{ marginBottom: 20 }}>
      <p style={{ fontSize: 11.5, color: "#767676", marginBottom: 8 }}>{label}</p>
      <div style={{
        position: "relative",
        border: "1.5px solid rgba(247,168,0,0.3)", borderRadius: 12,
        background: "white",
      }}>
        <button
          onClick={copy}
          aria-label={copied ? "Prompt copied to clipboard" : "Copy prompt to clipboard"}
          style={{
            position: "absolute", top: 8, right: 8,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
            background: copied ? "rgba(247,168,0,0.14)" : "white",
            color: copied ? "var(--gold-text)" : "var(--fhsu-black)",
            border: "1.5px solid " + (copied ? "var(--fhsu-gold)" : "rgba(247,168,0,0.3)"),
            borderRadius: 8, padding: "5px 10px", minHeight: 28,
            fontSize: 11.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
          }}
        >
          <Copy size={12} strokeWidth={2} aria-hidden="true" />
          <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
        </button>
        <pre style={{
          fontFamily: "'SF Mono', 'Menlo', 'Consolas', monospace",
          fontSize: 11.5, color: "#333", lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-word",
          padding: "14px 90px 14px 14px", margin: 0,
        }}>
          {prompt}
        </pre>
      </div>
    </div>
  );
}

function WorksheetGrid({ worksheet, accent }: { worksheet: { trigger: string; source: string; action: string; humanReview: string }; accent: { color: string; bg: string } }) {
  const boxes = [
    { label: "Trigger", text: worksheet.trigger },
    { label: "Information Source", text: worksheet.source },
    { label: "Agent Action", text: worksheet.action },
    { label: "Human Review Point", text: worksheet.humanReview },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
      {boxes.map((b) => (
        <div key={b.label} style={{
          background: accent.bg, border: `1px solid ${accent.color}`, borderRadius: 10,
          padding: "10px 12px",
        }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", color: accent.color, marginBottom: 4 }}>
            {b.label}
          </p>
          <p style={{ fontSize: 12.5, color: "#333", lineHeight: 1.5 }}>{b.text}</p>
        </div>
      ))}
    </div>
  );
}

export default function StationPromptsPage() {
  const params = useParams<{ stationId: string }>();
  const stationId = Number(params.stationId);
  const station = getStation(stationId);
  const sc = STATION_COLORS[stationId - 1];

  const hasDemos = station?.demos && station.demos.length > 0;
  const hasPrompts = station?.takeHomePrompts && station.takeHomePrompts.length > 0;

  if (!station || !sc || (!hasDemos && !hasPrompts)) {
    return (
      <main className="min-h-full flex items-center justify-center px-4" style={{ background: "white" }}>
        <div style={{ textAlign: "center", maxWidth: 320 }}>
          <p style={{ fontFamily: "'Barlow Condensed', 'Barlow', sans-serif", fontSize: 20, color: "var(--fhsu-black)", marginBottom: 8 }}>
            Nothing Here Yet
          </p>
          <Link href="/stations" style={{ color: "var(--gold-text)", fontWeight: 700, fontSize: 14 }}>← Back to Stations</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-full flex flex-col items-center px-4 pt-4 pb-7" style={{ background: "white" }}>
      <div className="page-container">
        <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18, minHeight: 44 }}>
          <ChevronLeft size={15} color="#666" strokeWidth={2} aria-hidden="true" />
          <Link href="/stations" style={{ color: "#666", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
            Stations
          </Link>
          <span aria-hidden="true" style={{ color: "#BBB", fontSize: 13 }}>/</span>
          <span aria-current="page" style={{ color: "var(--gold-text)", fontSize: 13, fontWeight: 700 }}>
            {hasDemos ? "Demos & Worksheet" : "Take-Home Prompts"}
          </span>
        </nav>

        <p style={{ fontSize: 10, color: "#767676", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4, fontWeight: 700 }}>
          Station {station.id} · {station.audience}
        </p>
        <h1 style={{ fontFamily: "'Barlow Condensed', 'Barlow', sans-serif", fontSize: 26, fontWeight: 700, color: "var(--fhsu-black)", marginBottom: 20 }}>
          {hasDemos ? "Demos & Worksheet" : "Take-Home Prompts"}
        </h1>

        {station.caveat && (
          <div style={{
            display: "flex", alignItems: "flex-start", gap: 8,
            marginBottom: 20,
            background: "#FFF8E6", border: "1px solid rgba(247,168,0,0.35)",
            borderRadius: 8, padding: "10px 12px",
          }}>
            <Info size={14} color="var(--gold-text)" strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }} />
            <p style={{ fontSize: 12, color: "#555", lineHeight: 1.5 }}>{station.caveat}</p>
          </div>
        )}

        {hasDemos && station.demos!.map((demo, di) => (
          <div key={`${station.id}-demo-${di}`} style={{ marginBottom: 32 }}>
            <p style={{ fontSize: 15, fontWeight: 700, color: "var(--fhsu-black)", marginBottom: 6 }}>{demo.title}</p>
            <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginBottom: 12 }}>{demo.description}</p>

            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "#F2F2F2", border: "1px dashed #CCC", borderRadius: 12,
              padding: "18px 14px", marginBottom: 16,
            }}>
              <PlayCircle size={22} color="#999" strokeWidth={1.8} aria-hidden="true" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: 12.5, color: "#767676" }}>
                {demo.videoUrl ? (
                  <a href={demo.videoUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold-text)", fontWeight: 700, textDecoration: "none" }}>
                    Watch the recording
                  </a>
                ) : (
                  "Video coming soon."
                )}
              </p>
            </div>

            {demo.prompt && <PromptBlock label="Prompt used in this demo" prompt={demo.prompt} />}

            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", color: "#767676", marginBottom: 8 }}>
              Worksheet
            </p>
            <WorksheetGrid worksheet={demo.worksheet} accent={sc} />
          </div>
        ))}

        {hasPrompts && (
          <>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", color: "#767676", marginBottom: 8 }}>
              General Instructions
            </p>
            {station.takeHomePrompts!.map((tp, ti) => (
              <div key={`${station.id}-prompt-${ti}`} style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: "var(--fhsu-black)", marginBottom: 2 }}>{tp.title}</p>
                <PromptBlock label={`Where: ${tp.where}`} prompt={tp.prompt} />
              </div>
            ))}
          </>
        )}

        <Footer />
      </div>
    </main>
  );
}
