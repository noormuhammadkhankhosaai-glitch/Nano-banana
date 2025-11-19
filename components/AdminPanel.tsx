
import React, { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
    LogoutIcon, 
    HomeIcon, 
    UsersIcon, 
    CogIcon, 
    BellIcon, 
    SearchIcon, 
    ChartBarIcon,
    TrashIcon
} from './Icon';
import { UserRecord } from '../contexts/AuthContext'; // Import UserRecord

export const AdminPanel: React.FC = () => {
    const { signOut, user, allUsers, deleteUser } = useAuth();
    const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'settings'>('dashboard');
    const [searchTerm, setSearchTerm] = useState('');
    const [showPasswords, setShowPasswords] = useState(false);

    // Filtered users based on search
    const filteredUsers = useMemo(() => {
        return allUsers.filter(u => 
            u.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
            (u.username && u.username.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [allUsers, searchTerm]);

    const handleDeleteUser = (email: string) => {
        if (window.confirm(`Are you sure you want to delete ${email}? This action cannot be undone.`)) {
            deleteUser(email);
        }
    };
    
    const systemLogs = [
        { id: 1, event: "System initialized", time: "09:00 AM", type: "info" },
        { id: 2, event: "Admin authenticated", time: "09:05 AM", type: "success" },
        { id: 3, event: "High traffic warning", time: "10:30 AM", type: "warning" },
        { id: 4, event: "Database backup completed", time: "11:00 AM", type: "success" },
    ];

    const MetricCard = ({ title, value, icon: Icon, trend, color }: any) => (
        <div className="bg-white border border-gray-200 p-4 sm:p-6 rounded-2xl shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className={`absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-${color}-500/5 rounded-full -mr-8 -mt-8 sm:-mr-10 sm:-mt-10 transition-transform group-hover:scale-125`}></div>
            <div className="flex justify-between items-start relative z-10">
                <div>
                    <p className="text-xs sm:text-sm text-gray-500 font-medium">{title}</p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1 sm:mt-2 tracking-tight">{value}</h3>
                </div>
                <div className={`p-2 sm:p-3 bg-${color}-50 text-${color}-600 rounded-lg sm:rounded-xl`}>
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
            </div>
            <div className="mt-3 sm:mt-4 flex items-center text-xs font-medium relative z-10">
                <span className={`${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'} flex items-center`}>
                    {trend}
                </span>
                <span className="text-gray-500 ml-2">vs last week</span>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 flex font-sans selection:bg-indigo-100">
            {/* Sidebar Navigation */}
            <aside className="w-16 lg:w-64 bg-white border-r border-gray-200 flex flex-col transition-all duration-300 shrink-0">
                <div className="h-16 sm:h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-gray-200">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                        <span className="font-bold text-white text-base sm:text-lg">N</span>
                    </div>
                    <span className="ml-3 font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 hidden lg:block">Nano Banana</span>
                </div>

                <nav className="flex-1 p-2 sm:p-4 space-y-1 sm:space-y-2 mt-4">
                    {[
                        { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
                        { id: 'users', label: 'User Management', icon: UsersIcon },
                        { id: 'settings', label: 'Settings', icon: CogIcon },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as any)}
                            className={`w-full flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-4 py-2 sm:py-3 rounded-xl transition-all duration-200 group ${
                                activeTab === item.id 
                                    ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                        >
                            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                            <span className="hidden lg:block text-sm">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-2 sm:p-4 border-t border-gray-200">
                    <button
                        onClick={signOut}
                        className="w-full flex items-center justify-center lg:justify-start gap-2 sm:gap-3 text-gray-500 hover:text-red-600 hover:bg-red-50 px-2 sm:px-4 py-2 sm:py-3 rounded-xl transition-all"
                    >
                        <LogoutIcon className="w-5 h-5" />
                        <span className="hidden lg:block font-medium text-sm">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden bg-gray-50">
                {/* Top Header */}
                <header className="h-16 sm:h-20 bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 px-4 sm:px-8 flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-4">
                        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 capitalize">{activeTab.replace('-', ' ')}</h2>
                        <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium border border-green-200">System Online</span>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-6">
                        <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
                            <BellIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                            <span className="absolute top-0 right-0 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                        </button>
                        <div className="flex items-center gap-2 sm:gap-3 pl-3 sm:pl-6 border-l border-gray-200">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-medium text-gray-900">Admin User</p>
                                <p className="text-xs text-gray-500">Super Administrator</p>
                            </div>
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full ring-2 ring-gray-100"></div>
                        </div>
                    </div>
                </header>

                <div className="p-4 sm:p-8 max-w-7xl mx-auto">
                    
                    {/* DASHBOARD VIEW */}
                    {activeTab === 'dashboard' && (
                        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                                <MetricCard 
                                    title="Total Users" 
                                    value={allUsers.length} 
                                    icon={UsersIcon} 
                                    trend="+12%" 
                                    color="indigo" 
                                />
                                <MetricCard 
                                    title="Generated Images" 
                                    value={allUsers.reduce((acc, u) => acc + (u.generatedImages?.length || 0), 0)} // Count total images
                                    icon={ChartBarIcon} 
                                    trend="+8.5%" 
                                    color="purple" 
                                />
                                <MetricCard 
                                    title="Server Uptime" 
                                    value="99.9%" 
                                    icon={ChartBarIcon} 
                                    trend="+0.2%" 
                                    color="green" 
                                />
                                <MetricCard 
                                    title="Avg. Latency" 
                                    value="420ms" 
                                    icon={CogIcon} 
                                    trend="-15ms" 
                                    color="pink" 
                                />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                                {/* Visual Chart Area */}
                                <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
                                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                                        <div>
                                            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Image Generation Analytics</h3>
                                            <p className="text-xs sm:text-sm text-gray-500">Daily activity over the last 7 days</p>
                                        </div>
                                        <select className="bg-gray-50 border border-gray-200 text-xs text-gray-700 rounded-lg px-2 sm:px-3 py-0.5 sm:py-1 outline-none focus:border-indigo-500">
                                            <option>Last 7 Days</option>
                                            <option>Last 30 Days</option>
                                        </select>
                                    </div>
                                    
                                    {/* Simulated Bar Chart */}
                                    <div className="h-48 sm:h-64 flex items-end justify-between gap-1 sm:gap-4 mt-4 sm:mt-8">
                                        {[45, 72, 58, 84, 62, 95, 55].map((height, idx) => (
                                            <div key={idx} className="flex-1 flex flex-col items-center gap-1 sm:gap-2 group">
                                                <div className="relative w-full bg-gray-100 rounded-t-lg overflow-hidden h-full flex items-end">
                                                    <div 
                                                        style={{ height: `${height}%` }} 
                                                        className={`w-full bg-gradient-to-t ${idx === 5 ? 'from-indigo-500 to-purple-500 shadow-lg' : 'from-gray-400 to-gray-300 group-hover:from-gray-500 group-hover:to-gray-400'} rounded-t-lg transition-all duration-500`}
                                                    ></div>
                                                </div>
                                                <span className="text-xs text-gray-500 font-medium">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Recent Logs */}
                                <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
                                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">System Activity</h3>
                                    <div className="space-y-4 sm:space-y-6 relative">
                                        {/* Timeline line */}
                                        <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gray-100"></div>
                                        
                                        {systemLogs.map((log) => (
                                            <div key={log.id} className="relative pl-8 group">
                                                <div className={`absolute left-0 top-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-4 border-white shadow-sm ${
                                                    log.type === 'success' ? 'bg-green-500' : 
                                                    log.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                                                }`}></div>
                                                <div>
                                                    <p className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{log.event}</p>
                                                    <p className="text-xs text-gray-500 font-mono mt-0.5">{log.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full mt-4 sm:mt-6 text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
                                        View All Logs &rarr;
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* USER MANAGEMENT VIEW */}
                    {activeTab === 'users' && (
                         <div className="space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
                                <div className="relative w-full md:w-96">
                                    <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <input 
                                        type="text"
                                        placeholder="Search users by email or username..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-gray-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-400 text-sm"
                                    />
                                </div>
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => setShowPasswords(!showPasswords)}
                                        className="px-3 py-2.5 text-sm font-medium bg-white hover:bg-gray-50 text-gray-700 rounded-xl transition-colors border border-gray-200"
                                    >
                                        {showPasswords ? 'Hide Secrets' : 'Show Secrets'}
                                    </button>
                                    <button className="px-3 py-2.5 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors shadow-lg shadow-indigo-200">
                                        Export CSV
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider border-b border-gray-200">
                                            <tr>
                                                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold whitespace-nowrap">User Details</th>
                                                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold whitespace-nowrap">Role</th>
                                                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold whitespace-nowrap">Credentials</th>
                                                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold whitespace-nowrap">Creations</th> {/* New column */}
                                                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold whitespace-nowrap">Joined Date</th>
                                                <th className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-right whitespace-nowrap">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {filteredUsers.length > 0 ? (
                                                filteredUsers.map((u, index) => (
                                                    <tr key={index} className="hover:bg-gray-50 transition-colors group">
                                                        <td className="px-4 py-3 sm:px-6 sm:py-4">
                                                            <div className="flex items-center gap-2 sm:gap-3">
                                                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center text-xs font-bold text-gray-600">
                                                                    {u.email.charAt(0).toUpperCase()}
                                                                </div>
                                                                <span className="font-medium text-gray-900">{u.email}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-3 sm:px-6 sm:py-4">
                                                            <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-xs font-medium border ${
                                                                u.role === 'admin' 
                                                                    ? 'bg-purple-100 text-purple-700 border-purple-200' 
                                                                    : 'bg-blue-100 text-blue-700 border-blue-200'
                                                            }`}>
                                                                {u.role.toUpperCase()}
                                                            </span>
                                                        </td>
                                                        <td className="px-4 py-3 sm:px-6 sm:py-4 font-mono text-gray-500">
                                                            {showPasswords ? (
                                                                <span className="bg-gray-100 px-2 py-1 rounded text-indigo-600 select-all border border-gray-200">
                                                                    {u.password || 'N/A'}
                                                                </span>
                                                            ) : (
                                                                '••••••••••••'
                                                            )}
                                                        </td>
                                                        <td className="px-4 py-3 sm:px-6 sm:py-4 text-gray-700">
                                                            {u.generatedImages?.length || 0} {/* Display creations count */}
                                                        </td>
                                                        <td className="px-4 py-3 sm:px-6 sm:py-4 text-gray-500 whitespace-nowrap">
                                                            {new Date(u.joinedAt).toLocaleDateString()}
                                                        </td>
                                                        <td className="px-4 py-3 sm:px-6 sm:py-4 text-right">
                                                            <div className="flex items-center justify-end gap-2">
                                                                <button 
                                                                    onClick={() => handleDeleteUser(u.email)}
                                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                                    title="Delete User"
                                                                >
                                                                    <TrashIcon className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                                        <div className="flex flex-col items-center">
                                                            <SearchIcon className="w-8 h-8 mb-2 opacity-20" />
                                                            <p>No users found matching "{searchTerm}"</p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                         </div>
                    )}

                    {/* SETTINGS VIEW */}
                    {activeTab === 'settings' && (
                         <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-8 shadow-sm mb-6 sm:mb-8">
                                <div className="flex items-start justify-between mb-4 sm:mb-6">
                                    <div>
                                        <h3 className="text-base sm:text-xl font-bold text-gray-900">General Settings</h3>
                                        <p className="text-gray-500 text-xs sm:text-sm mt-1">Configure application-wide behaviors.</p>
                                    </div>
                                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                        <CogIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                                    </div>
                                </div>
                                
                                <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-200 opacity-75 grayscale pointer-events-none">
                                    <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">
                                        Coming soon: Other configurations.
                                    </label>
                                    <p className="mt-2 sm:mt-3 text-xs text-gray-500">
                                        More settings for image quality, default models, and more will be available here.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-8 shadow-sm opacity-75 grayscale pointer-events-none">
                                <div className="flex items-center justify-between mb-3 sm:mb-4">
                                    <h3 className="text-base sm:text-xl font-bold text-gray-900">Maintenance Mode</h3>
                                    <div className="w-10 h-5 sm:w-12 sm:h-6 bg-gray-200 rounded-full relative">
                                        <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-gray-400 rounded-full absolute left-1 top-1"></div>
                                    </div>
                                </div>
                                <p className="text-gray-500 text-xs sm:text-sm">Temporarily disable access to the stylizer for all non-admin users. (Coming Soon)</p>
                            </div>
                         </div>
                    )}
                </div>
            </main>
        </div>
    );
};