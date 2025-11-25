import { useEffect, useState } from "react";
import Card from "../components/Card.jsx";

const STORAGE_KEY = "sireen_incidents";

const INCIDENT_TYPES = [
  { value: "staring", label: "Staring" },
  { value: "comments", label: "Comments / remarks" },
  { value: "following", label: "Following" },
  { value: "touching", label: "Unwanted touch" },
  { value: "online", label: "Online / social media" },
  { value: "other", label: "Other" },
];

const TIMES_OF_DAY = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "night", label: "Night" },
];

const PLACE_TYPES = [
  { value: "college", label: "College / coaching" },
  { value: "public_transport", label: "Metro / bus / train" },
  { value: "street", label: "Street / market" },
  { value: "work", label: "Workplace" },
  { value: "home_area", label: "Near home" },
  { value: "online", label: "Online" },
  { value: "other", label: "Other" },
];

function Safety() {
  const [type, setType] = useState("staring");
  const [timeOfDay, setTimeOfDay] = useState("evening");
  const [placeType, setPlaceType] = useState("street");
  const [locationText, setLocationText] = useState("");
  const [details, setDetails] = useState("");
  const [incidents, setIncidents] = useState([]);

  const [filterType, setFilterType] = useState("all");
  const [filterPlace, setFilterPlace] = useState("all");
  const [searchText, setSearchText] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setIncidents(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incidents));
  }, [incidents]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!locationText.trim()) return;

    const newIncident = {
      id: Date.now(),
      type,
      timeOfDay,
      placeType,
      locationText,
      details,
      timestamp: new Date().toISOString(),
    };

    setIncidents((prev) => [newIncident, ...prev]);
    setLocationText("");
    setDetails("");
    alert("Incident logged on this device (demo mode).");
  }

  // ---------- derived stats ----------
  const totalIncidents = incidents.length;

  const countBy = (key) =>
    incidents.reduce((acc, inc) => {
      const k = inc[key];
      if (!k) return acc;
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    }, {});

  const typeCounts = countBy("type");
  const timeCounts = countBy("timeOfDay");
  const placeCounts = countBy("placeType");

  function getTopLabel(countMap, sourceList) {
    const entries = Object.entries(countMap);
    if (!entries.length) return "Not enough data yet";
    entries.sort((a, b) => b[1] - a[1]);
    const [topKey, topCount] = entries[0];
    const label =
      sourceList.find((item) => item.value === topKey)?.label || topKey;
    return `${label} (${topCount})`;
  }

  const mostCommonType = getTopLabel(typeCounts, INCIDENT_TYPES);
  const mostCommonTime = getTopLabel(timeCounts, TIMES_OF_DAY);
  const mostCommonPlace = getTopLabel(placeCounts, PLACE_TYPES);

  // ---------- filters ----------
  const filteredIncidents = incidents.filter((inc) => {
    if (filterType !== "all" && inc.type !== filterType) return false;
    if (filterPlace !== "all" && inc.placeType !== filterPlace) return false;
    if (
      searchText &&
      !(
        inc.locationText.toLowerCase().includes(searchText.toLowerCase()) ||
        (inc.details || "").toLowerCase().includes(searchText.toLowerCase())
      )
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <Card
        title="I feel unsafe"
        subtitle="Log incidents like staring, comments or following so your experiences are not invisible."
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Type buttons */}
          <div className="flex flex-wrap gap-2 text-xs">
            {INCIDENT_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setType(t.value)}
                className={`px-3 py-1 rounded-full border ${
                  type === t.value
                    ? "bg-sireenPurple text-white border-sireenPurple"
                    : "bg-white text-gray-700 border-purple-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Time of day + place type */}
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">
                Time of day (approx.)
              </label>
              <select
                value={timeOfDay}
                onChange={(e) => setTimeOfDay(e.target.value)}
                className="w-full border border-purple-100 rounded-xl px-3 py-2 text-sm bg-white"
              >
                {TIMES_OF_DAY.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">
                Type of place
              </label>
              <select
                value={placeType}
                onChange={(e) => setPlaceType(e.target.value)}
                className="w-full border border-purple-100 rounded-xl px-3 py-2 text-sm bg-white"
              >
                {PLACE_TYPES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Location & details */}
          <div>
            <label className="block text-xs font-semibold mb-1">
              Where are you / where did this happen?
            </label>
            <input
              type="text"
              value={locationText}
              onChange={(e) => setLocationText(e.target.value)}
              placeholder="Example: Blue Line metro, Noida Sec 62 platform"
              className="w-full border border-purple-100 rounded-xl px-3 py-2 text-sm bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Details (optional)
            </label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="What exactly happened? How did it make you feel?"
              className="w-full border border-purple-100 rounded-xl px-3 py-2 text-sm bg-white"
            />
          </div>

          <button className="bg-sireenPurple text-white px-4 py-2 rounded-full text-sm font-semibold">
            Log incident
          </button>
        </form>
      </Card>

      {/* Stats card */}
      <Card
        title="Patterns in your logs"
        subtitle="This is private to this device. It can help you see patterns in when and where you feel unsafe."
      >
        {totalIncidents === 0 ? (
          <p className="text-xs text-gray-500">
            No incidents yet. As you log experiences, you&apos;ll see patterns
            here.
          </p>
        ) : (
          <ul className="text-xs text-gray-700 space-y-1">
            <li>
              <span className="font-semibold">Total incidents logged:</span>{" "}
              {totalIncidents}
            </li>
            <li>
              <span className="font-semibold">Most common type:</span>{" "}
              {mostCommonType}
            </li>
            <li>
              <span className="font-semibold">Most common time of day:</span>{" "}
              {mostCommonTime}
            </li>
            <li>
              <span className="font-semibold">Most common place type:</span>{" "}
              {mostCommonPlace}
            </li>
          </ul>
        )}
      </Card>

      {/* Filter + list */}
      <Card
        title="Your logs"
        subtitle="Use filters to review incidents from specific places or types."
      >
        <div className="flex flex-wrap gap-2 mb-3 text-xs">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="border border-purple-100 rounded-full px-3 py-1 bg-white"
          >
            <option value="all">All types</option>
            {INCIDENT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>

          <select
            value={filterPlace}
            onChange={(e) => setFilterPlace(e.target.value)}
            className="border border-purple-100 rounded-full px-3 py-1 bg-white"
          >
            <option value="all">All places</option>
            {PLACE_TYPES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search place or details..."
            className="flex-1 min-w-[180px] border border-purple-100 rounded-full px-3 py-1 bg-white"
          />
        </div>

        {filteredIncidents.length === 0 ? (
          <p className="text-xs text-gray-500">
            No incidents match these filters yet.
          </p>
        ) : (
          <ul className="space-y-2 max-h-64 overflow-y-auto text-xs">
            {filteredIncidents.map((inc) => (
              <li
                key={inc.id}
                className="border border-purple-100 rounded-xl p-2 bg-white"
              >
                <div className="flex flex-wrap justify-between gap-1 mb-1">
                  <span className="font-semibold capitalize">
                    {
                      INCIDENT_TYPES.find((t) => t.value === inc.type)
                        ?.label
                    }
                  </span>
                  <span className="text-[10px] text-gray-500">
                    {new Date(inc.timestamp).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="text-[11px] text-gray-600 mb-1">
                  <span className="font-semibold">Place type:</span>{" "}
                  {
                    PLACE_TYPES.find((p) => p.value === inc.placeType)
                      ?.label
                  }{" "}
                  ·{" "}
                  <span className="font-semibold">Time:</span>{" "}
                  {
                    TIMES_OF_DAY.find((t) => t.value === inc.timeOfDay)
                      ?.label
                  }
                </div>
                <div className="text-gray-800 mb-1">
                  {inc.locationText}
                </div>
                {inc.details && (
                  <div className="text-gray-700 whitespace-pre-line">
                    {inc.details}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

export default Safety;
