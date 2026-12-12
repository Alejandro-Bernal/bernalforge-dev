import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui";

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-xl border border-border bg-surface px-6 py-14 text-center sm:px-12">
          <div className="bg-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-text sm:text-4xl">
              Have a product to ship? Let us build it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-text-muted">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. [Placeholder] Short pitch for the contact call to action.
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink href="/contact">Start a project</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
