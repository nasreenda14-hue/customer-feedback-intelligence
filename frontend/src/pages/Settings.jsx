
import { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

import {
  User,
  Bell,
  Brain,
  Settings as SettingsIcon,
  Save,
  CheckCircle,
} from "lucide-react";

function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@example.com",
    role: "Administrator",
  });

  const [notifications, setNotifications] = useState({
    newReviews: true,
    negativeReviews: true,
    weeklyReport: false,
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    dateFormat: "DD/MM/YYYY",
  });

  const [saved, setSaved] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;

    setNotifications((prev) => ({
      ...prev,
      [name]: checked,
    }));

    setSaved(false);
  };

  const handlePreferenceChange = (e) => {
    const { name, value } = e.target;

    setPreferences((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6">

          {/* Page Heading */}

          <div className="flex items-center gap-3">
            <SettingsIcon className="h-7 w-7 text-blue-600" />

            <h2 className="text-2xl font-bold text-gray-800">
              Settings
            </h2>
          </div>

          <p className="mt-2 text-gray-600">
            Manage your account and application preferences.
          </p>

          {/* Profile Settings */}

          <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <User className="h-6 w-6 text-blue-600" />

              <h3 className="text-lg font-bold text-gray-800">
                Profile Information
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Role
                </label>

                <input
                  type="text"
                  value={profile.role}
                  disabled
                  className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
                />
              </div>

            </div>
          </section>

          {/* Notification Settings */}

          <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <Bell className="h-6 w-6 text-amber-600" />

              <h3 className="text-lg font-bold text-gray-800">
                Notification Preferences
              </h3>
            </div>

            <div className="space-y-5">

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-800">
                    New Reviews
                  </p>
                  <p className="text-sm text-gray-500">
                    Receive notifications when new reviews arrive.
                  </p>
                </div>

                <input
                  type="checkbox"
                  name="newReviews"
                  checked={notifications.newReviews}
                  onChange={handleNotificationChange}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-800">
                    Negative Reviews
                  </p>
                  <p className="text-sm text-gray-500">
                    Get notified about negative customer feedback.
                  </p>
                </div>

                <input
                  type="checkbox"
                  name="negativeReviews"
                  checked={notifications.negativeReviews}
                  onChange={handleNotificationChange}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-800">
                    Weekly Report
                  </p>
                  <p className="text-sm text-gray-500">
                    Receive a weekly customer feedback summary.
                  </p>
                </div>

                <input
                  type="checkbox"
                  name="weeklyReport"
                  checked={notifications.weeklyReport}
                  onChange={handleNotificationChange}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

            </div>
          </section>

          {/* Application Preferences */}

          <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <SettingsIcon className="h-6 w-6 text-purple-600" />

              <h3 className="text-lg font-bold text-gray-800">
                Application Preferences
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Language
                </label>

                <select
                  name="language"
                  value={preferences.language}
                  onChange={handlePreferenceChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="English">English</option>
                  <option value="Malayalam">Malayalam</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Date Format
                </label>

                <select
                  name="dateFormat"
                  value={preferences.dateFormat}
                  onChange={handlePreferenceChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>

            </div>
          </section>

          {/* AI Information */}

          <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">

            <div className="mb-4 flex items-center gap-3">
              <Brain className="h-6 w-6 text-green-600" />

              <h3 className="text-lg font-bold text-gray-800">
                AI Model Information
              </h3>
            </div>

            <div className="rounded-lg bg-green-50 p-4">
              <p className="font-semibold text-gray-800">
                Customer Sentiment Analysis
              </p>

              <p className="mt-2 text-sm text-gray-600">
                Model: TF-IDF + Logistic Regression
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Framework: Scikit-learn
              </p>

              <p className="mt-1 text-sm text-gray-600">
                API: Python FastAPI
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Sentiment Categories: Positive, Negative, Neutral
              </p>
            </div>
          </section>

          {/* Save Button */}

          <div className="mt-6 flex flex-wrap items-center gap-4">

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
            >
              <Save className="h-5 w-5" />
              Save Settings
            </button>

            {saved && (
              <p className="flex items-center gap-2 text-sm font-medium text-green-600">
                <CheckCircle className="h-5 w-5" />
                Settings saved for this session.
              </p>
            )}

          </div>

        </main>
      </div>
    </div>
  );
}

export default Settings;
