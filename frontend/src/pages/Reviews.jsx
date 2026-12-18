
import { useState, useEffect } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

import { MessageSquare } from "lucide-react";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalReviews: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`http://localhost:5000/reviews?page=${pagination.currentPage}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch reviews");
        }
        return response.json();
      })
      .then((result) => {
        setReviews(result.data);
        setPagination(result.pagination);
      })
      .catch((error) => {
        console.error("Reviews error:", error);
        setError("Unable to load reviews.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [pagination.currentPage]);

  const sentimentStyles = {
    positive: "bg-green-100 text-green-700",
    negative: "bg-rose-100 text-rose-700",
    neutral: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6">

          <div className="flex items-center gap-3">
            <MessageSquare className="h-7 w-7 text-blue-600" />

            <h2 className="text-2xl font-bold text-gray-800">
              Customer Reviews
            </h2>
          </div>

          <p className="mt-2 text-gray-600">
            View and analyze all customer feedback.
          </p>

          <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-gray-800">
                All Reviews
              </h3>

              <p className="text-sm text-gray-500">
                Total Reviews: {pagination.totalReviews}
              </p>
            </div>

            {loading && (
              <p className="py-8 text-center text-gray-500">
                Loading reviews...
              </p>
            )}

            {error && (
              <p className="py-8 text-center text-rose-600">
                {error}
              </p>
            )}

            {!loading && !error && (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">

                    <thead>
                      <tr className="border-b bg-slate-50 text-sm text-gray-600">
                        <th className="px-4 py-4">#</th>
                        <th className="px-4 py-4">Customer Review</th>
                        <th className="px-4 py-4">Sentiment</th>
                        <th className="px-4 py-4">Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {reviews.map((item, index) => (
                        <tr
                          key={item._id}
                          className="border-b last:border-0 hover:bg-slate-50"
                        >
                          <td className="px-4 py-4 text-sm text-gray-500">
                            {(pagination.currentPage - 1) * 10 + index + 1}
                          </td>

                          <td className="max-w-md px-4 py-4 text-sm text-gray-700">
                            {item.review}
                          </td>

                          <td className="px-4 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                sentimentStyles[item.sentiment] ||
                                "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {item.sentiment}
                            </span>
                          </td>

                          <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}

                      {reviews.length === 0 && (
                        <tr>
                          <td
                            colSpan="4"
                            className="px-4 py-8 text-center text-gray-500"
                          >
                            No reviews found.
                          </td>
                        </tr>
                      )}
                    </tbody>

                  </table>
                </div>

                {/* Pagination */}

                <div className="mt-6 flex items-center justify-between">

                  <p className="text-sm text-gray-500">
                    Page {pagination.currentPage} of {pagination.totalPages}
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setPagination((prev) => ({
                          ...prev,
                          currentPage: prev.currentPage - 1,
                        }))
                      }
                      disabled={pagination.currentPage <= 1}
                      className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <button
                      onClick={() =>
                        setPagination((prev) => ({
                          ...prev,
                          currentPage: prev.currentPage + 1,
                        }))
                      }
                      disabled={
                        pagination.currentPage >= pagination.totalPages
                      }
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>

                </div>
              </>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}

export default Reviews;
