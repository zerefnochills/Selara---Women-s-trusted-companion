import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";

function Home() {
  return (
    <div className="space-y-4">
      <section className="bg-gradient-to-r from-sireenPurple to-purple-600 text-white rounded-3xl p-6 shadow-md">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Welcome to Sireen
        </h1>
        <p className="text-sm text-purple-100 mb-4 max-w-xl">
          A quiet companion for women to log unsafe experiences, track their
          health and mood, and discover support and government schemes in one
          place.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/safety"
            className="bg-white text-sireenPurple px-4 py-2 rounded-full text-sm font-semibold shadow-sm"
          >
            I feel unsafe
          </Link>
          <Link
            to="/health"
            className="bg-purple-800/40 border border-purple-200 px-4 py-2 rounded-full text-sm"
          >
            Health & periods
          </Link>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Safety" subtitle="Log incidents & patterns">
          <p className="text-xs text-gray-600 mb-3">
            Capture &quot;small&quot; but uncomfortable moments like staring,
            comments or following – with place, time and notes.
          </p>
          <Link
            to="/safety"
            className="text-xs font-semibold text-sireenPurple"
          >
            Go to safety →
          </Link>
        </Card>

        <Card title="Health" subtitle="Period & mood tracker">
          <p className="text-xs text-gray-600 mb-3">
            Simple period predictions, mood journaling and yoga poses for relief
            during difficult days.
          </p>
          <Link
            to="/health"
            className="text-xs font-semibold text-sireenPurple"
          >
            Go to health →
          </Link>
        </Card>

        <Card title="Support" subtitle="Schemes & shared stories">
          <p className="text-xs text-gray-600 mb-3">
            Find government schemes, helplines and real stories from other women
            so you know you are not alone.
          </p>
          <Link
            to="/schemes"
            className="text-xs font-semibold text-sireenPurple"
          >
            Explore support →
          </Link>
        </Card>
      </div>
    </div>
  );
}

export default Home;
