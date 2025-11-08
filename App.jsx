import React from "react";
import { Search, Bell, UserCircle, BarChart2, Users, ClipboardList, Settings, Loader } from "lucide-react";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">CoachMetrics Pro</h1>
        <div className="flex items-center gap-4">
          <Search className="w-5 h-5 text-gray-600 cursor-pointer" />
          <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />
          <UserCircle className="w-10 h-10 text-gray-600 cursor-pointer" />
        </div>
      </nav>

      <div className="flex">
        <aside className="w-64 bg-white shadow-md h-screen p-6">
          <ul className="space-y-6 text-gray-700 font-semibold">
            <li className="flex items-center gap-3 cursor-pointer text-blue-600">
              <BarChart2 className="w-5 h-5" /> Dashboard
            </li>
            <li className="flex items-center gap-3 cursor-pointer hover:text-blue-600">
              <Users className="w-5 h-5" /> Clients
            </li>
            <li className="flex items-center gap-3 cursor-pointer hover:text-blue-600">
              <ClipboardList className="w-5 h-5" /> Programs
            </li>
            <li className="flex items-center gap-3 cursor-pointer hover:text-blue-600">
              <Settings className="w-5 h-5" /> Settings
            </li>
          </ul>
        </aside>

        <main className="flex-1 p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <DashboardCard title="Active Clients" value="42" icon={<Users className="w-6 h-6 text-blue-600" />} />
            <DashboardCard title="Programs Running" value="8" icon={<ClipboardList className="w-6 h-6 text-green-600" />} />
            <DashboardCard title="Completion Rate" value="76%" icon={<BarChart2 className="w-6 h-6 text-purple-600" />} />
          </div>

          <section className="mt-12">
            <h3 className="text-2xl font-bold mb-4">Recent Activity</h3>

            <div className="bg-white shadow-md rounded-lg p-6">
              <ActivityItem text="John completed Week 2 Assessment" />
              <ActivityItem text="Sarah joined a new Wellbeing Program" />
              <ActivityItem text="Mark submitted his progress check-in" />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

const DashboardCard = ({ title, value, icon }) => (
  <div className="bg-white shadow-md rounded-lg p-6 flex items-center gap-4">
    <div>{icon}</div>
    <div>
      <h4 className="text-lg font-semibold text-gray-700">{title}</h4>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const ActivityItem = ({ text }) => (
  <div className="border-b py-3 text-gray-700 flex items-center gap-3">
    <Loader className="w-4 h-4 text-gray-500" />
    {text}
  </div>
);

export default App;