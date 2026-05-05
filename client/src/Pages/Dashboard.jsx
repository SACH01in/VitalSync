import React from 'react';
import { useUser } from '../context/UserContext';

const Dashboard = () => {
    const { user, logout, loading } = useUser();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white shadow rounded-lg p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <button
                            onClick={logout}
                            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                        >
                            Logout
                        </button>
                    </div>

                    {user && (
                        <div className="space-y-4">
                            <div className="border-b pb-4">
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">Profile Information</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Name</label>
                                        <p className="text-lg text-gray-900">{user.name}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Email</label>
                                        <p className="text-lg text-gray-900">{user.email}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Gender</label>
                                        <p className="text-lg text-gray-900 capitalize">{user.gender}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Verified</label>
                                        <p className={`text-lg ${user.isVerified ? 'text-green-600' : 'text-red-600'}`}>
                                            {user.isVerified ? 'Yes' : 'No'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <h3 className="text-lg font-medium text-gray-800 mb-2">Welcome to VitalSync!</h3>
                                <p className="text-gray-600">
                                    Your account has been successfully set up. You can now access all the features of our platform.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;