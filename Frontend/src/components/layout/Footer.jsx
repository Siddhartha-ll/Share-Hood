import { Link } from "react-router-dom";
import Container from "./Container";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white py-8">
      <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <Link to="/" className="text-lg font-bold tracking-tight text-brand-700">Share Hood</Link>
          <p className="mt-1 text-sm text-slate-500">A community that grows by sharing.</p>
        </div>
        <div className="flex flex-col items-center gap-3 text-sm text-slate-500 sm:flex-row sm:gap-6">
          <Link to="/terms" className="font-semibold text-brand-700 transition hover:text-brand-900">Terms and Conditions</Link>
          <span>© {year} Share Hood. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
}
