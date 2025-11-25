import Card from "../components/Card.jsx";

function About() {
  return (
    <div className="space-y-4">
      <Card title="About Sireen">
        <p className="text-sm text-gray-700 mb-2">
          Sireen is a prototype built for the WIE-Hackearth 2025 hackathon to
          explore how technology can support women in situations that are often
          ignored – like constant staring, comments or being followed – and
          connect them with health tools and real-world support.
        </p>
        <p className="text-xs text-gray-600 mb-2">
          The goal is not to replace legal systems or counselling, but to give
          women a quiet companion that listens, records and organises their
          experiences and well-being in one place.
        </p>
      </Card>

      <Card title="Jewellery-based wearable concept">
        <p className="text-xs text-gray-700 mb-2">
          In future, Sireen could connect to a small device hidden inside
          everyday jewellery such as earrings or nose rings. With a discreet
          press, the device could:
        </p>
        <ul className="text-xs text-gray-700 list-disc list-inside mb-2">
          <li>Log an &quot;I feel unsafe&quot; event instantly in the app.</li>
          <li>Optionally share location with trusted contacts.</li>
          <li>
            Start a short, encrypted local audio buffer (only with clear
            consent).
          </li>
        </ul>
        <p className="text-[10px] text-gray-500">
          The hackathon version focuses on the app and web experience. Hardware
          is represented as a concept for future development with strong privacy
          and legal consultation.
        </p>
      </Card>
    </div>
  );
}

export default About;
