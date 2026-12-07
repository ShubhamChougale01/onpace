import { Accordion, Badge, Button, Card, Hero, Input, Logo, Section, Select, Tabs, Textarea, ThemeToggle, TrustedMarks } from '../components/ui'

const swatches = ['bg', 'surface', 'surface-2', 'text', 'muted', 'primary', 'accent', 'border', 'danger', 'success']

export default function StyleGuide() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3">Skip to content</a>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Logo />
        <ThemeToggle />
      </header>
      <main id="main">
        <Hero
          title="Move it on pace."
          sub="onpace design system — brand A “Midnight Route”. Tokens, components and motion in one place."
          actions={<><Button variant="accent">Get a quote</Button><Button variant="ghost">Track your order</Button></>}
        />
        <Section id="colour" title="Colour tokens" intro="Defined in src/styles/tokens.css for light and dark.">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {swatches.map((s) => (
              <li key={s} className="overflow-hidden rounded-md border border-line-soft">
                <div className="h-14" style={{ background: `var(--color-${s})` }} />
                <p className="p-2 text-xs font-semibold">--color-{s}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="type" title="Typography">
          <p className="font-display text-3xl font-extrabold">Sora — display headings</p>
          <p className="mt-2">Plus Jakarta Sans — body copy at 17px with generous leading, loaded locally.</p>
        </Section>
        <Section id="buttons" title="Buttons, badges, cards">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button><Button variant="accent">Accent</Button><Button variant="ghost">Ghost</Button><Button disabled>Disabled</Button>
            <Badge>Same day</Badge><Badge>Rush</Badge>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card><h3 className="text-xl font-bold">Glass card</h3><p className="text-muted">Blurred, translucent surface.</p></Card>
            <Card glass={false}><h3 className="text-xl font-bold">Solid card</h3><p className="text-muted">Opaque surface with soft shadow.</p></Card>
          </div>
        </Section>
        <Section id="forms" title="Form fields" intro="Labels, hints and an always-mounted aria-live error slot.">
          <form className="grid max-w-xl gap-2" onSubmit={(e) => e.preventDefault()} noValidate>
            <Input label="Name" hint="As it appears on your account" placeholder="Jordan Lee" />
            <Input label="Email" type="email" error="Enter a valid email address" defaultValue="not-an-email" />
            <Select label="Service"><option>Same day</option><option>Next day</option></Select>
            <Textarea label="Message" />
          </form>
        </Section>
        <Section id="tabs" title="Tabs (arrow keys, Home, End)">
          <Tabs label="Service explorer" tabs={[
            { id: 'a', label: 'Primary', content: <Card>Same day, next day, rush, dedicated.</Card> },
            { id: 'b', label: 'For your need', content: <Card>Sortation, final mile, white glove…</Card> },
            { id: 'c', label: 'Industry', content: <Card>Retail, pharma, e-commerce…</Card> },
          ]} />
        </Section>
        <Section id="accordion" title="Accordion">
          <Accordion items={[
            { id: '1', question: 'Do you deliver same day?', answer: 'Yes — order before the cut-off for same-day delivery across the GTA.' },
            { id: '2', question: 'Can I track my parcel?', answer: 'Use the Track Your Order page with your tracking number.' },
          ]} />
        </Section>
        <Section id="trusted" title="Trusted by (fictional placeholders)"><TrustedMarks /></Section>
      </main>
    </>
  )
}
