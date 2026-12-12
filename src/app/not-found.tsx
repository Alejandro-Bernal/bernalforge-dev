import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-4xl font-bold text-text">Page not found</h1>
      <p className="mt-3 text-text-muted">The page you are looking for does not exist.</p>
      <div className="mt-8 flex justify-center"><ButtonLink href="/">Back home</ButtonLink></div>
    </Container>
  );
}
