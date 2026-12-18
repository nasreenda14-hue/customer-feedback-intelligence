import { useState, useEffect } from "react";
import { Star } from "lucide-react";

function RecentReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/reviews?page=1")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch reviews");
        }
        return response.json();
      })
      .then((result) => {
        setReviews(result.data);
      })
      .catch((error) => {
        console.error("Error fetching reviews:", error);
        setError("Unable to load reviews");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const sentimentStyles = {
    Positive: "bg-green-100 text-green-700",
    Negative: "bg-rose-100 text-rose-700",
    Neutral: "bg-amber-100 text-amber-700",
  };
  return (
    <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Recent Reviews</h2>
        <Star className="h-5 w-5 text-gray-400" />
      </div>
      {loading && <p>Loading reviews...</p>}

      {error && <p className="text-rose-600">{error}</p>}

      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-gray-500">
                <th className="px-4 py-3">Customer Review</th>
                <th className="px-4 py-3">Sentiment</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((item) => (
                <tr key={item.id} className="border-b last:border-b-0">
                  <td className="px-4 py-4 text-sm text-gray-700">
                    {item.review}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${sentimentStyles[item.sentiment]}`}
                    >
                      {item.sentiment}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}

              {reviews.length === 0 && (
                <tr key="no-reviews">
                  <td
                    colSpan="3"
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No reviews found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentReviews;
