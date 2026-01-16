'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, Heart, Shield } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const { data: session } = useSession();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2 rounded-lg">
                                <Heart className="h-6 w-6 text-white" />
                            </div>
                            <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                HopeFund
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                            Home
                        </Link>

                        {session && (
                            <Link href={session.user.role === 'admin' ? '/dashboard/admin' : '/dashboard/user'} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                                Dashboard
                            </Link>
                        )}

                        {!session ? (
                            <div className="flex items-center space-x-4">
                                <Link href="/login" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">
                                    Log in
                                </Link>
                                <Link href="/register" className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200">
                                    Register
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-gray-500">Hi, {session.user.name}</span>
                                <button
                                    onClick={() => signOut({ callbackUrl: '/' })}
                                    className="text-gray-600 hover:text-red-500 font-medium transition-colors"
                                >
                                    Log out
                                </button>
                                {session.user.role === 'admin' && (
                                    <span className="px-2 py-1 text-xs font-semibold bg-purple-100 text-purple-700 rounded-full border border-purple-200">
                                        Admin
                                    </span>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-indigo-600 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50">
                            Home
                        </Link>
                        {session && (
                            <Link href={session.user.role === 'admin' ? '/dashboard/admin' : '/dashboard/user'} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50">
                                Dashboard
                            </Link>
                        )}
                        {!session ? (
                            <>
                                <Link href="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50">
                                    Log in
                                </Link>
                                <Link href="/register" className="block px-3 py-2 rounded-md text-base font-medium text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50">
                                    Register
                                </Link>
                            </>
                        ) : (
                            <button
                                onClick={() => signOut({ callbackUrl: '/' })}
                                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:text-red-800 hover:bg-red-50"
                            >
                                Log out
                            </button>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
