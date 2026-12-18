import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { UserRound, LogOut, Camera, X, ChevronDown } from "lucide-react";

function SubmitReview() {
  const navigate = useNavigate();

  const { customer, isLoggedIn, logout, updateCustomer } = useAuth();

  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [name, setName] = useState(customer?.name || "");
  const [profileImage, setProfileImage] = useState(
    customer?.profileImage || "",
  );

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Image size must be less than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleProfileSave = async () => {
    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await updateCustomer({
        name: name.trim(),
        profileImage,
      });

      setEditOpen(false);
      setMenuOpen(false);
    } catch (error) {
      setError(error.message || "Unable to save profile.");
    } finally {
      setLoading(false);
    }
  };
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setResult("");

    if (!isLoggedIn) {
      navigate("/login", {
        state: { from: "/submit-review" },
      });
      return;
    }

    if (!review.trim()) {
      setError("Please enter your feedback.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          review: review.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Something went wrong");
      }

      const sentiment =
        data.sentiment || data.data?.sentiment || data.result?.sentiment;

      setResult(sentiment || "Review submitted successfully");
      setReview("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const initial = customer?.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Customer Feedback</h1>

          <div className="relative">
            {isLoggedIn ? (
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 rounded-full hover:bg-gray-100 p-1 transition"
              >
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                    {initial}
                  </div>
                )}

                <ChevronDown size={16} className="text-gray-500" />
              </button>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Login
              </button>
            )}

            {/* Profile Dropdown */}
            {menuOpen && isLoggedIn && (
              <div className="absolute right-0 top-14 w-64 bg-white rounded-xl shadow-lg border border-gray-200 p-3 z-20">
                <div className="flex items-center gap-3 px-2 py-3">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-11 h-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                      {initial}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 truncate">
                      {customer?.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {customer?.email}
                    </p>
                  </div>
                </div>

                <div className="border-t my-2" />

                <button
                  onClick={() => {
                    setName(customer?.name || "");
                    setProfileImage(customer?.profileImage || "");
                    setEditOpen(true);
                    setMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100 text-sm"
                >
                  <UserRound size={18} />
                  Edit Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-red-600 hover:bg-red-50 text-sm"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Review Form */}
      <main className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Share Your Feedback
            </h2>

            <p className="text-gray-500 mt-3">
              Your opinion helps us improve our products and services.
            </p>
          </div>

          {!isLoggedIn && (
            <div className="bg-blue-50 border border-blue-100 text-blue-700 rounded-lg p-4 mb-6 text-sm">
              Please login before submitting your feedback.
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 rounded-lg p-4 mb-5 text-sm">
              {error}
            </div>
          )}

          {result && (
            <div className="bg-green-50 border border-green-100 text-green-700 rounded-lg p-4 mb-5">
              <p className="font-semibold">Review submitted successfully!</p>

              <p className="text-sm mt-2">
                AI Sentiment:{" "}
                <span className="font-bold capitalize">{result}</span>
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Your Review
            </label>

            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Write your experience here..."
              maxLength={2000}
              rows={7}
              className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

            <div className="text-right text-xs text-gray-400 mt-2">
              {review.length}/2000 characters
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-60"
            >
              {loading ? "Analyzing Review..." : "Submit Review"}
            </button>
          </form>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Edit Profile</h2>

              <button
                onClick={() => setEditOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Profile Image */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile preview"
                    className="w-24 h-24 rounded-full object-cover border"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-semibold">
                    {name.charAt(0).toUpperCase() || "U"}
                  </div>
                )}

                <label
                  htmlFor="profile-upload"
                  className="absolute bottom-0 right-0 bg-white border shadow rounded-full p-2 cursor-pointer hover:bg-gray-100"
                >
                  <Camera size={17} />
                </label>

                <input
                  id="profile-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <p className="text-xs text-gray-500 mt-3">
                Upload profile picture (maximum 2 MB)
              </p>

              {profileImage && (
                <button
                  type="button"
                  onClick={() => setProfileImage("")}
                  className="text-xs text-red-500 mt-2 hover:underline"
                >
                  Remove picture
                </button>
              )}
            </div>

            {/* Name */}
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 mb-5"
              placeholder="Enter your name"
            />

            {/* Email */}
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={customer?.email || ""}
              disabled
              className="w-full border bg-gray-100 rounded-lg px-4 py-3 text-gray-500 mb-6"
            />

            <div className="flex gap-3">
              <button
                onClick={() => setEditOpen(false)}
                className="flex-1 border border-gray-300 rounded-lg py-3 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleProfileSave}
                disabled={loading}
                className="flex-1 bg-blue-600 text-white rounded-lg py-3 hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SubmitReview;
