
import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import communityImage from "../../assets/community-sharing.svg";

export default function Hero() {
  const { user, loading } = useAuth();

  const destination =
    user?.role === "admin" || user?.avatar_path
      ? "/dashboard"
      : user
        ? "/profile"
        : "/register";

  return (
    <section id="top" className="overflow-hidden bg-[#f1f7f3]">
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="text-sm font-semibold tracking-wide text-[#39745d]">
            A better way to share locally
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
            Useful things are better when{" "}
            <span className="text-[#39745d]">shared.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
            Find tools, discover skills, and connect with people in
            your community. Borrow what you need and share what you can.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button
              as={Link}
              to={destination}
              className="min-h-12 rounded-lg bg-[#39745d] px-7 hover:bg-[#2e604d]"
              disabled={loading}
            >
              {loading
                ? "Loading..."
                : user
                  ? "Go to Browse"
                  : "Get started"}
            </Button>

            <Button
              as="a"
              href="#features"
              variant="outline"
              className="min-h-12 rounded-lg border-[#b8d1c4] bg-white px-7 text-[#315d4b]"
            >
              Explore features
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500 lg:justify-start">
            <span>Share resources</span>
            <span>Learn from others</span>
            <span>Build community</span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <img
            src={communityImage}
            alt="Two neighbours exchanging a toolbox"
            className="h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
