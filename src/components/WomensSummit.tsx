import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, Handshake, MapPin } from "lucide-react";
import RegistrationButton, { WOMENS_SUMMIT_SPONSOR_URL } from "@/components/RegistrationButton";

type Session = { time: string; title: string; detail?: string; kind?: "break" | "keynote" | "panel" | "parallel" };

/** Preliminary agenda as provided by the organizers (subject to change). */
const AGENDA: Session[] = [
  { time: "9:00 AM", title: "Registration, Coffee & Community Showcase", kind: "break" },
  { time: "9:45 AM", title: "Welcome & Host Remarks" },
  { time: "10:00 AM", title: "Opening Keynote: Production AI on AWS", kind: "keynote" },
  { time: "10:45 AM", title: "Networking Break", kind: "break" },
  { time: "11:00 AM", title: "Parallel tracks", detail: "Track A: Cloud & AI · Track B: Sovereign Cloud & Defence AI", kind: "parallel" },
  { time: "12:00 PM", title: "Lunch & Employer / Talent Pipeline Mixer", kind: "break" },
  { time: "1:15 PM", title: "Founders & Funders Panel: Scaling Women-Led Tech", kind: "panel" },
  { time: "2:00 PM", title: "Hands-on sessions", detail: "Room A: GenAI Builder Lab · Room B: Small Business AWS Workshop", kind: "parallel" },
  { time: "3:15 PM", title: "Afternoon Break", kind: "break" },
  { time: "3:30 PM", title: "Closing Panel: Inclusive Leadership & Next-Gen Builders", kind: "panel" },
  { time: "4:15 PM", title: "Closing Remarks: AWS Hero Journey & Open Networking Reception", kind: "keynote" },
];

const KIND_LABEL: Record<NonNullable<Session["kind"]>, string> = {
  break: "Break", keynote: "Keynote", panel: "Panel", parallel: "Parallel",
};

const WomensSummit = () => (
  <section id="womens-summit" className="scroll-mt-36 border-t border-border bg-gradient-surface py-24 md:scroll-mt-28 md:py-32">
    <div className="container mx-auto px-6">
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-accent">Next event · March 6, 2027</span>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">AWS North America Women's Summit 2027</h2>
          <p className="mt-3 text-lg font-semibold text-accent">Eastern Canada Flagship Edition</p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            To celebrate International Women's Month 2027, AWS community leaders are launching a city summit in Ottawa:
            keynotes, hands-on labs, founder and funder conversations, and a talent pipeline mixer.
          </p>
          <ul className="mt-8 space-y-3 font-mono text-sm text-muted-foreground">
            <li className="flex items-center gap-3"><Calendar className="h-4 w-4 shrink-0 text-accent" /> Saturday, March 6, 2027</li>
            <li className="flex items-center gap-3"><Clock className="h-4 w-4 shrink-0 text-accent" /> 9:00 AM – 5:00 PM (Eastern)</li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 shrink-0 text-accent" /> Invest Ottawa, 7 Bayview Yards, Ottawa, ON</li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <RegistrationButton className="h-14 w-full max-w-full px-5 text-base sm:w-[320px]" />
            <Button asChild size="lg" variant="outline" className="h-14 border-accent/50 bg-background/20 px-8 text-base hover:bg-accent/10 hover:text-foreground">
              <a href={WOMENS_SUMMIT_SPONSOR_URL} target="_blank" rel="noopener noreferrer">
                <Handshake className="mr-2 h-5 w-5" /> Become a sponsor
              </a>
            </Button>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">Sponsorship opens the organizer's Eventbrite page: use <span className="text-foreground">Contact</span> there to reach the team.</p>
        </div>

        <div>
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
            <h3 className="text-2xl font-bold">Agenda</h3>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">Preliminary · subject to change</p>
          </div>
          <ol className="space-y-2">
            {AGENDA.map((s) => (
              <li key={s.time} className={`grid grid-cols-[5.5rem_1fr] gap-4 rounded-md border px-4 py-3 ${s.kind === "break" ? "border-border/60 bg-background/30" : "border-border bg-card shadow-card"}`}>
                <span className="pt-0.5 font-mono text-sm font-semibold text-accent">{s.time}</span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className={`font-semibold ${s.kind === "break" ? "text-muted-foreground" : "text-foreground"}`}>{s.title}</span>
                    {s.kind && s.kind !== "break" && (
                      <span className="rounded border border-primary/30 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-accent">{KIND_LABEL[s.kind]}</span>
                    )}
                  </span>
                  {s.detail && <span className="mt-1 block text-sm text-muted-foreground">{s.detail}</span>}
                </span>
              </li>
            ))}
          </ol>
          <a href="/events" className="mt-6 inline-flex items-center font-mono text-sm font-semibold text-accent hover:text-foreground">
            All community events <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default WomensSummit;
