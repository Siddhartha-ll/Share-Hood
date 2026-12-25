

import Container from "../layout/Container";
import { Link } from "react-router-dom";

const listings = [
  { name: "Electric Drill", type: "Tool", owner: "Shared by Amara" },
  { name: "Guitar Lessons", type: "Skill", owner: "Shared by Dev" },
  { name: "Lawn Mower", type: "Tool", owner: "Shared by Amara" },
];

export default function Hero() {
  return (
    <section className="bg-[#F5F6FA]">
      <Container className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:py-28">

        <div className="max-w-xl">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
            Share more.
            <br />
            <span className="text-[#2563EB]">Waste less.</span>
            <br />
            Connect locally.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
            Borrow useful things, share your skills and connect with people
            in your community. Share Hood makes sharing simple.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/register"
              className="rounded-md bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Get started
            </Link>

            <a
              href="#features"
              className="rounded-md border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#111827] transition hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              Learn more
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between border-b border-gray-200 pb-5">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">
                Community listings
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                See what people are sharing
              </p>
            </div>

            <span className="rounded-md bg-blue-50 px-3 py-2 text-xs font-semibold text-[#2563EB]">
              Browse
            </span>
          </div>

          <div className="divide-y divide-gray-100">
            {listings.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 py-5"
              >
                <div>
                  <h3 className="font-semibold text-[#111827]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.owner}
                  </p>
                </div>

                <span className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase text-[#2563EB]">
                  {item.type}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/login"
            className="mt-3 block rounded-md bg-[#111827] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Explore the community
          </Link>
        </div>

      </Container>
    </section>
  );
}
