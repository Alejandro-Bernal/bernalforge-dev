import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="font-mono text-sm text-signal">404 · signal lost</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-text">This page drifted out of orbit.</h1>
      <p className="mt-3 text-text-muted">The page you are looking for does not exist.</p>
      <div className="mt-8 flex justify-center"><ButtonLink href="/">Back to the Forge</ButtonLink></div>
    </Container>
  );
}
