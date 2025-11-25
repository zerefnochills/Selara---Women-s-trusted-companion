import { useEffect, useState } from "react";
import Card from "../components/Card.jsx";

const STORAGE_KEY = "sireen_stories";
const MAX_CHARS = 600;

const STORY_TYPES = [
  { value: "all", label: "All" },
  { value: "staring", label: "Staring" },
  { value: "comments", label: "Comments / remarks" },
  { value: "following", label: "Following" },
  { value: "online", label: "Online / social media" },
  { value: "workplace", label: "Workplace" },
  { value: "family", label: "Family / known people" },
];

function Stories() {
  const [text, setText] = useState("");
  const [city, setCity] = useState("");
  const [kind, setKind] = useState("staring");
  const [filterKind, setFilterKind] = useState("all");
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setStories(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
  }, [stories]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim() || text.length > MAX_CHARS) return;

    const newStory = {
      id: Date.now(),
      text,
      city,
      kind,
      createdAt: new Date().toISOString(),
    };

    setStories((prev) => [newStory, ...prev]);
    setText("");
    setCity("");
    setKind("staring");
  }

  const filteredStories = stories.filter((s) =>
    filterKind === "all" ? true : s.kind === filterKind
  );

  const remaining = MAX_CHARS - text.length;
  const tooLong = remaining < 0;

  return (
    <div className="space-y-4">
      <Card
        title="Share your experience"
        subtitle="Anonymous stories help others feel less alone and show how common these situations are."
      >
        <p className="text-[11px] text-gray-600 mb-2">
          Please do not share full names, phone numbers or any identifiable
          information. This space is for feelings and experiences, not for
          naming specific people.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          <div className="flex flex-wrap gap-2 text-xs mb-1">
            {STORY_TYPES.filter((t) => t.value !== "all").map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setKind(t.value)}
                className={`px-3 py-1 rounded-full border ${
                  kind === t.value
                    ? "bg-sireenPurple text-white border-sireenPurple"
                    : "bg-white text-gray-700 border-purple-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <textarea
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share what you faced, how it felt, and where it happened (without sharing personal details)."
            className="w-full border border-purple-100 rounded-xl px-3 py-2 text-sm bg-white"
          />
          <div className="flex justify-between text-[11px] text-gray-500">
            <span>
              Type:{" "}
              {
                STORY_TYPES.find((t) => t.value === kind)?.label
              }
            </span>
            <span className={tooLong ? "text-red-500" : ""}>
              {remaining} characters left
            </span>
          </div>

          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City (optional)"
            className="w-full border border-purple-100 rounded-xl px-3 py-2 text-sm bg-white"
          />

          <button
            disabled={tooLong || !text.trim()}
            className="bg-sireenPurple text-white px-4 py-2 rounded-full text-sm font-semibold disabled:opacity-60"
          >
            Post anonymously
          </button>
        </form>
      </Card>

      <Card
        title="Stories"
        subtitle="Filter by type to see how often certain experiences are shared."
      >
        <div className="flex flex-wrap gap-2 mb-3 text-xs">
          {STORY_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setFilterKind(t.value)}
              className={`px-3 py-1 rounded-full border ${
                filterKind === t.value
                  ? "bg-sireenPurple text-white border-sireenPurple"
                  : "bg-white text-gray-700 border-purple-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {filteredStories.length === 0 ? (
          <p className="text-xs text-gray-500">
            No stories yet for this category.
          </p>
        ) : (
          <ul className="space-y-3 max-h-80 overflow-y-auto text-xs">
            {filteredStories.map((s) => (
              <li
                key={s.id}
                className="border border-purple-100 rounded-xl p-3 bg-white"
              >
                <div className="flex justify-between items-center mb-1 gap-2">
                  <span className="text-[11px] font-semibold text-sireenPurple">
                    {
                      STORY_TYPES.find((t) => t.value === s.kind)
                        ?.label
                    }
                  </span>
                  <span className="text-[10px] text-gray-500">
                    {new Date(s.createdAt).toLocaleDateString("en-IN")}
                  </span>
                </div>
                <p className="text-gray-800 mb-2 whitespace-pre-line">
                  {s.text}
                </p>
                <div className="flex justify-between text-[10px] text-gray-500">
                  <span>{s.city || "City not shared"}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

export default Stories;
