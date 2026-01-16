import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';
import { stripe } from '@/lib/stripe';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        const { amount } = await req.json();

        if (!session || !session.user || !(session.user as any).id) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        if (!amount || amount <= 0) {
            return NextResponse.json({ message: 'Invalid amount' }, { status: 400 });
        }

        await dbConnect();

        // Create a pending donation record
        const donation = await Donation.create({
            userId: (session.user as any).id,
            amount: amount,
            status: 'pending',
        });

        // Create Stripe Checkout Session
        const checkoutSession = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: 'Donation to NGO',
                        },
                        unit_amount: amount * 100, // Cents
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.NEXTAUTH_URL}/dashboard/user?success=true`,
            cancel_url: `${process.env.NEXTAUTH_URL}/dashboard/user?canceled=true`,
            metadata: {
                donationId: donation._id.toString(),
                userId: (session.user as any).id,
            },
        });

        // Update donation with paymentId (Session ID)
        donation.paymentId = checkoutSession.id;
        await donation.save();

        return NextResponse.json({ url: checkoutSession.url, donationId: donation._id });
    } catch (error) {
        console.error('Donation Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        // If admin, could return all; for now assume user history
        // Or if admin route is separate. Let's make this for current user.
        // But the requirement says "Admin: View all donation records".
        // I might split this or check role.

        let query = {};
        if ((session.user as any).role !== 'admin') {
            query = { userId: (session.user as any).id };
        }

        const donations = await Donation.find(query).sort({ createdAt: -1 }).populate('userId', 'name email');

        return NextResponse.json(donations);

    } catch (error) {
        console.error('Fetch Donation Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
