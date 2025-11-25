import { useEffect, useState } from "react";
import Card from "../components/Card.jsx";

const CYCLE_KEY = "sireen_cycle";
const MOODS_KEY = "sireen_moods";

function addDays(dateString, days) {
  const d = new Date(dateString);
  d.setDate(d.getDate() + days);
  return d;
}

function formatDate(d) {
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
}

function Health() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState(28);
  const [mood, setMood] = useState(null);
  const [moodNote, setMoodNote] = useState("");
  const [moodLogs, setMoodLogs] = useState([]);

  // Load stored cycle + moods
  useEffect(() => {
    const savedCycle = localStorage.getItem(CYCLE_KEY);
    if (savedCycle) {
      const { lastPeriod: lp, cycleLength: cl } = JSON.parse(savedCycle);
      if (lp) setLastPeriod(lp);
      if (cl) setCycleLength(cl);
    }
    const savedMoods = localStorage.getItem(MOODS_KEY);
    if (savedMoods) setMoodLogs(JSON.parse(savedMoods));
  }, []);

  // Store cycle whenever changed
  useEffect(() => {
    localStorage.setItem(
      CYCLE_KEY,
      JSON.stringify({ lastPeriod, cycleLength })
    );
  }, [lastPeriod, cycleLength]);

  // Store moods whenever changed
  useEffect(() => {
    localStorage.setItem(MOODS_KEY, JSON.stringify(moodLogs));
  }, [moodLogs]);

  // Period prediction
  let predictionText = "";
  if (lastPeriod) {
    const next = addDays(lastPeriod, Number(cycleLength || 28));
    const pmsStart = addDays(next.toISOString(), -3);
    predictionText = `Next expected period around ${formatDate(
      next
    )}. Likely PMS days: ${formatDate(pmsStart)} – ${formatDate(next)}.`;
  }

  // Mood handling
  function handleMoodSubmit(e) {
    e.preventDefault();
    if (!mood) return;
    const newLog = {
      id: Date.now(),
      mood,
      note: moodNote,
      date: new Date().toISOString(),
    };
    setMoodLogs((prev) => [newLog, ...prev].slice(0, 30)); // keep last 30
    setMoodNote("");
  }

  const moodSummary = moodLogs.reduce(
    (acc, log) => {
      acc[log.mood] = (acc[log.mood] || 0) + 1;
      return acc;
    },
    /** @type {Record<string, number>} */ ({})
  );

  const moodEmojis = ["😊", "🙂", "😐", "☹️", "😭"];

  return (
    <div className="space-y-4">
      <Card
        title="Period tracker"
        subtitle="Basic prediction to help plan and understand your cycle."
      >
        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">
              Last period start date
            </label>
            <input
              type="date"
              value={lastPeriod}
              onChange={(e) => setLastPeriod(e.target.value)}
              className="border border-purple-100 rounded-xl px-3 py-2 text-sm w-full max-w-xs bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Average cycle length (days)
            </label>
            <input
              type="number"
              min="20"
              max="40"
              value={cycleLength}
              onChange={(e) => setCycleLength(e.target.value)}
              className="border border-purple-100 rounded-xl px-3 py-2 text-sm w-full max-w-xs bg-white"
            />
          </div>
          {predictionText && (
            <p className="text-xs text-sireenPurple font-medium bg-sireenSoft border border-purple-100 rounded-xl px-3 py-2">
              {predictionText}
            </p>
          )}
        </div>
      </Card>

      <Card
        title="Mood & energy check-in"
        subtitle="Track how you feel over days, not just one moment."
      >
        <form onSubmit={handleMoodSubmit} className="space-y-3 text-sm">
          <div className="flex gap-3 text-xl">
            {moodEmojis.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setMood(emoji)}
                className={`w-10 h-10 flex items-center justify-center rounded-full border ${
                  mood === emoji
                    ? "bg-sireenPurple text-white border-sireenPurple"
                    : "bg-white border-purple-100"
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={moodNote}
            onChange={(e) => setMoodNote(e.target.value)}
            placeholder="Add an optional note about how you're feeling today..."
            className="w-full border border-purple-100 rounded-xl px-3 py-2 text-sm bg-white"
          />
          <button className="bg-sireenPurple text-white px-4 py-2 rounded-full text-sm font-semibold">
            Save today&apos;s mood
          </button>
        </form>

        {moodLogs.length > 0 && (
          <div className="mt-4 space-y-2">
            <h3 className="text-xs font-semibold text-gray-700">
              Recent check-ins
            </h3>
            <ul className="space-y-1 max-h-40 overflow-y-auto text-xs">
              {moodLogs.slice(0, 10).map((log) => (
                <li
                  key={log.id}
                  className="border border-purple-100 rounded-xl px-3 py-1 bg-white"
                >
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-lg">{log.mood}</span>
                    <span className="text-[10px] text-gray-500">
                      {new Date(log.date).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                  {log.note && (
                    <p className="text-[11px] text-gray-700 mt-1">
                      {log.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-2 text-[11px] text-gray-600">
              <span className="font-semibold">Mood counts:</span>{" "}
              {moodEmojis
                .filter((m) => moodSummary[m])
                .map((m) => `${m} × ${moodSummary[m]}`)
                .join("  ·  ") || "No data yet"}
            </div>
          </div>
        )}
      </Card>

      <Card
        title="Yoga & relief during periods"
        subtitle="Simple, gentle poses that many find helpful."
      >
        <ul className="text-xs space-y-2 text-gray-700">
          <li>
            <span className="font-semibold">Child&apos;s Pose (Balasana):</span>{" "}
            relaxes lower back and hips, can ease cramps.
          </li>
          <li>
            <span className="font-semibold">
              Cat-Cow (Marjaryasana/Bitilasana):
            </span>{" "}
            gentle movement for spine and abdomen tension.
          </li>
          <li>
            <span className="font-semibold">Supine Twist:</span> can help with
            lower back tightness.
          </li>
          <li>
            <span className="font-semibold">Supported Bridge:</span> with pillow
            for lower back support and circulation.
          </li>
        </ul>
        <p className="text-[10px] text-gray-500 mt-2">
          This is not medical advice. Everyone&apos;s body is different – listen
          to your body and consult a doctor if needed.
        </p>
      </Card>
    </div>
  );
}

export default Health;
