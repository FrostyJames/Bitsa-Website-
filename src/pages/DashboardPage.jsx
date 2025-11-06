export default function DashboardPage() {
  return (
    <section className="min-h-screen bg-linear-to-b from-blue-50 via-white to-cyan-50 px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
          BITSA Member Dashboard
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">Upcoming Events</h3>
            <p className="text-gray-700">View and RSVP to BITSA meetups, hackathons, and workshops.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-cyan-600 mb-2">Member Tools</h3>
            <p className="text-gray-700">Access resources, submit blog posts, and manage your profile.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">Community</h3>
            <p className="text-gray-700">Connect with fellow BITSA members and join student-led initiatives.</p>
          </div>
        </div>
      </div>
    </section>
  );
}