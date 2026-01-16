'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Heart, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface Donation {
    _id: string;
    amount: number;
    status: 'pending' | 'success' | 'failed';
    createdAt: string;
}

function UserDashboardContent() {
    const { data: session } = useSession();
    const [donations, setDonations] = useState<Donation[]>([]);
    const [amount, setAmount] = useState<number>(10);
    const [loading, setLoading] = useState(false);
    const searchParams = useSearchParams();
    const success = searchParams.get('success');
    const canceled = searchParams.get('canceled');

    useEffect(() => {
        fetch('/api/donations')
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) setDonations(data);
            })
            .catch((err) => console.error(err));
    }, [success]);

    const handleDonate = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/donations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount }),
            });
            const data = await res.json();
            if (data.url) {
                window.location.href = data.url;
            }
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const totalDonated = donations
        .filter((d) => d.status === 'success')
        .reduce((acc, curr) => acc + curr.amount, 0);

    return (
        <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
            {success && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Thank you for your donation! It has been successfully recorded.
                </div>
            )}
            {canceled && (
                <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-xl flex items-center">
                    <XCircle className="h-5 w-5 mr-2" />
                    Donation canceled. You can try again whenever you are ready.
                </div>
            )}

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
                <p className="mt-2 text-gray-600">Welcome back, {session?.user?.name}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Donation Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 col-span-1 md:col-span-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-red-500" /> Make a Donation
                    </h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                                Amount (USD)
                            </label>
                            <div className="relative rounded-md shadow-sm">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <span className="text-gray-500 sm:text-sm">$</span>
                                </div>
                                <input
                                    type="number"
                                    name="amount"
                                    id="amount"
                                    className="block w-full rounded-md border-gray-300 pl-7 py-3 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={(e) => setAmount(Number(e.target.value))}
                                    min="1"
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleDonate}
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
                        >
                            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Donate via Stripe'}
                        </button>
                        <p className="text-xs text-gray-500 text-center">
                            Secure payment processing.
                        </p>
                    </div>
                </div>

                {/* Stats & History */}
                <div className="col-span-1 md:col-span-2 space-y-8">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Impact</h3>
                        <p className="text-4xl font-bold text-indigo-600">${totalDonated.toFixed(2)}</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800">Donation History</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {donations.length === 0 ? (
                                        <tr>
                                            <td colSpan={3} className="px-6 py-10 text-center text-gray-500">
                                                No donations found.
                                            </td>
                                        </tr>
                                    ) : (
                                        donations.map((donation) => (
                                            <tr key={donation._id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(donation.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    ${donation.amount.toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${donation.status === 'success' ? 'bg-green-100 text-green-800' :
                                                            donation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                'bg-red-100 text-red-800'}`}>
                                                        {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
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
            </div>
        </div>
    );
}

export default function UserDashboard() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin h-8 w-8 text-indigo-600" /></div>}>
            <UserDashboardContent />
        </Suspense>
    );
}
