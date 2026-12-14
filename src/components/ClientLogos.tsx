const container = 'mx-auto w-full max-w-[1720px] px-6 lg:px-[5.7vw]';

interface Client {
  name: string;
  initial: string;
  industry: string;
}

const clients: Client[] = [
  { name: 'Northstar Freight', initial: 'NF', industry: 'Logistics' },
  { name: 'MetricPulse Cloud', initial: 'MP', industry: 'SaaS' },
  { name: 'Vertex Commerce', initial: 'VC', industry: 'Retail' },
  { name: 'Meridian Health', initial: 'MH', industry: 'Healthcare' },
  { name: 'Apex Financial', initial: 'AF', industry: 'Fintech' },
  { name: 'Orbit Logistics', initial: 'OL', industry: 'Logistics' },
];

export function ClientLogos() {
  return (
    <section id="clients" className="scroll-mt-20 bg-white py-20 lg:py-25 border-t border-[#ecf0ee]">

      <div className={container}>

        <div className="max-w-[720px] mx-auto text-center">

          <p className="flex justify-center items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-1.5 w-5 rounded-full bg-accent" />
            TRUSTED BY
            <span className="h-1.5 w-5 rounded-full bg-accent" />
          </p>

          <h2 className="mt-4 max-w-[640px] mx-auto font-heading text-[32px] font-semibold leading-[1.16] tracking-[-1.2px] text-ink md:text-[42px]">
            Backed by teams{' '}
            <span className="text-accent">scaling software, automation, and growth</span>
          </h2>

        </div>

        <div className="mt-16 relative overflow-hidden">

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-10 mx-auto max-w-[1100px]">

            {clients.map((client) => (
              <article
                key={client.name}
                className="flex h-[96px] w-full items-center justify-center rounded-xl border border-[#dce7de] bg-[#f5f9f6] transition-all duration-300 hover:border-accent hover:bg-white hover:shadow-[0_12px_30px_rgba(18,64,57,0.08)]"
              >

                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-lg bg-accent text-white font-heading text-[20px] font-bold tracking-tighter transition-colors duration-300 group-hover:bg-[#006969]">
                  {client.initial}
                </div>

              </article>
            ))}

          </div>

          <div className="absolute inset-0 -z-10 bg-[radial-gradient(600px_circle_at_50%_-10%,rgba(11,133,119,0.06),transparent_60%)]" />

        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-xs font-medium text-muted">
          <span className="h-px w-16 bg-[#dce7de]" />
          <p>Partners across engineering, AI, and digital growth</p>
          <span className="h-px w-16 bg-[#dce7de]" />
        </div>

      </div>

    </section>
  );
}
