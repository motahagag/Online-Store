export const ErrorNote = ({ message }) =>
  message ? (
    <p role="alert" className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
      {message}
    </p>
  ) : null;

export const Card = ({ title, children, className = '' }) => (
  <section className={`p-6 bg-white shadow-md rounded-xl ${className}`}>
    {title && <h2 className="mb-4 text-lg font-bold">{title}</h2>}
    {children}
  </section>
);

export const Stat = ({ label, value }) => (
  <div className="p-5 bg-white shadow-md rounded-xl">
    <p className="mb-1 text-sm text-[var(--text-light)]">{label}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

// رسم أعمدة بسيط بدون مكتبات
export const BarChart = ({ items, format }) => {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="flex items-end gap-1 h-40" role="img" aria-label="chart">
      {items.map((i) => (
        <div key={i.label} className="flex-1 min-w-0 group relative flex flex-col justify-end h-full">
          <div
            className="w-full bg-[var(--primary-color)] rounded-t-sm opacity-80 group-hover:opacity-100"
            style={{ height: `${Math.max(2, (i.value / max) * 100)}%` }}
            title={`${i.label}: ${format ? format(i.value) : i.value}`}
          />
        </div>
      ))}
    </div>
  );
};

export const Th = ({ children }) => <th className="px-4 py-3 text-sm font-semibold text-start">{children}</th>;
export const Td = ({ children, className = '' }) => <td className={`px-4 py-3 text-sm ${className}`}>{children}</td>;

export const Table = ({ head, children }) => (
  <div className="overflow-x-auto bg-white shadow-md rounded-xl">
    <table className="w-full">
      <thead className="bg-[var(--bg-light)]">
        <tr>{head.map((h) => <Th key={h}>{h}</Th>)}</tr>
      </thead>
      <tbody className="divide-y">{children}</tbody>
    </table>
  </div>
);

export const Stars = ({ value }) => (
  <span className="text-yellow-500" aria-label={`${value}/5`}>
    {'★'.repeat(value)}
    <span className="text-gray-300">{'★'.repeat(5 - value)}</span>
  </span>
);
