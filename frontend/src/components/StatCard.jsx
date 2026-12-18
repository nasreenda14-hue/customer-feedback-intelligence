function StatCard({ title, value, percentage, color }) {
  return (
    <div className={`w-full rounded-xl p-6 shadow-sm ${color}`}>
      <h2 className="text-base font-medium text-gray-700">{title}</h2>
      <p className="mt-3 text-3xl font-bold text-gray-900">{value}</p>
      {percentage !== undefined && (
        <p className="mt-2 text-sm font-medium text-gray-600">
          {percentage}% of total reviews
        </p>
      )}
    </div>
  );
}

export default StatCard;
