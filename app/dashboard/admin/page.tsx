'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { Users, DollarSign, Activity } from 'lucide-react';
import { redirect } from 'next/navigation';

interface Donation {
    _id: string;
    userId: { name: string; email: string } | null;
    amount: number;
    status: 'pending' | 'success' | 'failed';
    createdAt: string;
}

export default function AdminDashboard() {
    const { data: session, status } = useSession();
    const [donations, setDonations] = useState<Donation[]>([]);

    // Protect admin route client-side as well
    if (status === 'authenticated' && session.user.role !== 'admin') {
        redirect('/dashboard/user');
    }

    useEffect(() => {
        fetch('/api/donations')
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) setDonations(data);
            })
            .catch((err) => console.error(err));
    }, []);

    const totalRaised = donations
        .filter((d) => d.status === 'success')
        .reduce((acc, curr) => acc + curr.amount, 0);

    const totalDonationsCount = donations.length;
    // This is a rough unique count based on visible donations, 
    // ideally API should provide stats, but calculating on client for MVP
    const uniqueDonors = new Set(donations.map(d => d.userId?.email)).size;

    return (
        <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="mt-2 text-gray-600">Overview of platform activity</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-3 bg-green-100 rounded-full mr-4">
                        <DollarSign className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Funds Raised</p>
                        <p className="text-2xl font-bold text-gray-900">${totalRaised.toFixed(2)}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-3 bg-blue-100 rounded-full mr-4">
                        <Activity className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Donations</p>
                        <p className="text-2xl font-bold text-gray-900">{totalDonationsCount}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-3 bg-purple-100 rounded-full mr-4">
                        <Users className="h-8 w-8 text-purple-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Active Donors</p>
                        <p className="text-2xl font-bold text-gray-900">{uniqueDonors}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-800">All Donations</h3>
                    <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-600 text-sm font-medium rounded-lg transition-colors">
                        Export Data
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {donations.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                                        No records found.
                                    </td>
                                </tr>
                            ) : (
                                donations.map((donation) => (
                                    <tr key={donation._id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(donation.createdAt).toLocaleDateString()} {new Date(donation.createdAt).toLocaleTimeString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <div className="font-medium">{donation.userId?.name || 'Unknown'}</div>
                                            <div className="text-gray-500">{donation.userId?.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            ${donation.amount.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${donation.status === 'success' ? 'bg-green-100 text-green-800' :
                                                    donation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-red-100 text-red-800'}`}>
                                                {donation.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
