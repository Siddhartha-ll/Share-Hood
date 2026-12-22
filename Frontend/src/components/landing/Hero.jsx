
import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="top" className="bg-gradient-to-b from-brand-50 to-white">
      <Container className="py-20 text-center sm:py-28">
        <h1 className="mx-auto max-w-5xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Share tools, skills and more in one place
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          Borrow what you need, lend what you have, and share your skills with
          people in your local community. Make sharing simple and convenient.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} to="/register" className="sm:min-w-44">
            Get started
          </Button>

          <Button as="a" href="#features" variant="outline">
            See features
          </Button>
        </div>
      </Container>
    </section>
  );
}
