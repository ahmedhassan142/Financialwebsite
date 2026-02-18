import { connectDB } from '@/lib/db';
import Lead from '../../../models/Leads';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const leadSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Valid phone number required'),
  service: z.enum(['loan', 'investment', 'tax', 'insurance', 'retirement']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    
    // Validate input
    const result = leadSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        //@ts-ignore
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    // Create lead
    const lead = await Lead.create(body);

    // Here you would typically send an email notification
    // await sendLeadNotification(lead);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Lead submitted successfully',
        lead 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Lead submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Get all leads (protected - admin only)
export async function GET(req: Request) {
  try {
    await connectDB();
    
    // In a real app, you'd check if user is admin
    // const auth = requireAuth();
    
    const leads = await Lead.find().sort({ createdAt: -1 });
    
    return NextResponse.json({ leads }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
}