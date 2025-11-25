import { useMemo, useState } from "react";
import Card from "../components/Card.jsx";
import schemes from "../data/schemes.js";

const CATEGORIES = [
  "All",
  "Education & awareness",
  "Entrepreneurship",
  "Business & marketing",
  "Safety & support",
  "Savings & family",
  "Health & maternity",
];

function Schemes() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredSchemes = useMemo(
    () =>
      schemes.filter((s) => {
        if (category !== "All" && s.category !== category) return false;
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.eligibility.toLowerCase().includes(q)
        );
      }),
    [search, category]
  );

  return (
    <div className="space-y-4">
      <Card
        title="Government schemes & support"
        subtitle="Search and filter programmes and resources for women in India."
      >
        <div className="flex flex-wrap gap-2 mb-4 text-xs">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, benefit, eligibility..."
            className="flex-1 min-w-[200px] border border-purple-100 rounded-full px-3 py-2 bg-white text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-4 text-xs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full border ${
                category === cat
                  ? "bg-sireenPurple text-white border-sireenPurple"
                  : "bg-white text-gray-700 border-purple-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredSchemes.length === 0 ? (
          <p className="text-xs text-gray-500">
            No schemes match this search yet. Try a different keyword or
            category.
          </p>
        ) : (
          <div className="space-y-3 text-xs">
            {filteredSchemes.map((s) => (
              <div
                key={s.name}
                className="border border-purple-100 rounded-xl p-3 bg-white"
              >
                <div className="flex justify-between gap-2">
                  <h3 className="font-semibold text-sireenPurple">
                    {s.name}
                  </h3>
                  <span className="text-[10px] px-2 py-1 rounded-full bg-sireenSoft text-sireenPurple border border-purple-100">
                    {s.category}
                  </span>
                </div>
                <p className="mt-1 text-gray-700">{s.description}</p>
                <p className="mt-1 text-[11px] text-gray-600">
                  <span className="font-semibold">Eligibility:</span>{" "}
                  {s.eligibility}
                </p>
                <a
                  href={s.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-[11px] font-semibold text-sireenPurple"
                >
                  Official link →
                </a>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card title="Helplines" subtitle="Save and share with others.">
        <ul className="text-xs space-y-1">
          <li>
            <span className="font-semibold">112:</span> Emergency number
            (police, ambulance, fire).
          </li>
          <li>
            <span className="font-semibold">181:</span> Women helpline in many
            states.
          </li>
          <li>
            <span className="font-semibold">1091:</span> Women helpline (police)
            in several cities.
          </li>
        </ul>
        <p className="text-[10px] text-gray-500 mt-2">
          Availability can vary by state – this app is a starting point, not a
          replacement for local information.
        </p>
      </Card>
    </div>
  );
}

export default Schemes;
