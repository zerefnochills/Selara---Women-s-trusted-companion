function Card({ title, subtitle, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-4 mb-4">
      {title && (
        <h2 className="text-lg font-semibold text-sireenPurple mb-1">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-xs text-gray-500 mb-3">{subtitle}</p>
      )}
      {children}
    </div>
  );
}

export default Card;
