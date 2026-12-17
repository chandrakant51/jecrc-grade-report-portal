import { ASSETS } from '../config/navigation';
import { Icon } from '../components/ui/Icon';

interface AuthLayoutProps {
  badgeIcon: string;
  badgeText: string;
  headline: string;
  description: string;
  highlights?: Array<{ icon: string; title: string; description: string }>;
  children: React.ReactNode;
}

export function AuthLayout({
  badgeIcon,
  badgeText,
  headline,
  description,
  highlights,
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      {/* Left Brand & Campus Panel */}
      <aside className="relative hidden lg:flex lg:col-span-6 bg-primary text-on-primary flex-col justify-between p-10 xl:p-14 overflow-hidden min-h-screen">
        <img
          src={ASSETS.campusBg}
          alt="JECRC Foundation College Campus"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-primary/80" aria-hidden="true" />

        {/* Top Brand Lockup */}
        <header className="relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-md bg-surface p-1.5 shadow-sm flex items-center justify-center shrink-0">
            <img
              src={ASSETS.crest}
              alt="JECRC Foundation College Crest"
              className="w-full h-full object-contain rounded-sm"
            />
          </div>
          <div>
            <p className="font-headline text-title-lg text-on-primary tracking-tight">
              JECRC Foundation College
            </p>
            <p className="text-body-sm text-primary-container">
              Jaipur Engineering College &amp; Research Centre
            </p>
          </div>
        </header>

        {/* Center Institutional Value Proposition */}
        <div className="relative z-10 max-w-lg flex flex-col gap-6 my-auto py-8">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-secondary/80 border border-accent/40">
            <Icon name={badgeIcon} className="text-body-md text-on-primary" />
            <span className="font-label text-label-md text-on-primary">{badgeText}</span>
          </div>

          <h2 className="font-headline text-display-lg text-on-primary text-balance">{headline}</h2>

          <p className="text-body-lg text-primary-container text-pretty leading-relaxed">
            {description}
          </p>

          {highlights && highlights.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-md bg-secondary/50 border border-accent/30 p-4 flex items-start gap-3"
                >
                  <Icon name={item.icon} className="text-primary-container text-title-lg shrink-0" />
                  <div>
                    <p className="font-label text-label-lg text-on-primary">{item.title}</p>
                    <p className="text-body-sm text-primary-container">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Bottom Attribution */}
        <footer className="relative z-10 flex items-center justify-between gap-4 pt-6 border-t border-secondary/60">
          <p className="text-body-sm text-primary-container">JECRC GRADE PORTAL • Session 2026-27</p>
          <p className="font-label text-label-md text-on-primary">Developed by: Chandrakant Sharma</p>
        </footer>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="lg:col-span-6 flex flex-col justify-between bg-background p-6 sm:p-10 lg:p-14 min-h-screen">
        {/* Mobile/Tablet Top Brand Header */}
        <div className="flex lg:hidden items-center gap-3 pb-6">
          <div className="w-11 h-11 rounded bg-surface border border-outline-variant p-1 flex items-center justify-center shrink-0">
            <img
              src={ASSETS.crest}
              alt="JECRC Foundation College Crest"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="font-headline text-title-md text-primary">JECRC Foundation College</p>
            <p className="text-body-sm text-on-surface-variant">JECRC Grade Portal</p>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto my-auto">{children}</div>

        <footer className="pt-6 text-center text-body-sm text-on-surface-variant">
          © 2026 JECRC Foundation College • Developed by: Chandrakant Sharma
        </footer>
      </main>
    </div>
  );
}
