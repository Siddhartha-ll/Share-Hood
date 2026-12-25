
import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-[#111827] py-10 text-white">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Link to="/" className="text-xl font-bold">
              Share Hood
            </Link>

            <p className="mt-2 text-sm text-gray-400">
              Sharing resources. Building communities.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-gray-300">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>

            <a href="#features" className="transition hover:text-white">
              Features
            </a>

            <a href="#how" className="transition hover:text-white">
              How it works
            </a>

            <Link to="/terms" className="transition hover:text-white">
              Terms and Conditions
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} Share Hood. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
