import { NextResponse } from 'next/server';
import { z } from 'zod';

const emiSchema = z.object({
  principal: z.number().positive(),
  rate: z.number().positive(),
  tenure: z.number().positive(),
});

function calculateEMI(principal: number, rate: number, tenure: number) {
  const monthlyRate = rate / 12 / 100;
  const months = tenure * 12;
  
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);
  
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;
  
  return {
    emi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayment: Math.round(totalPayment * 100) / 100,
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    const result = emiSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input parameters' },
        { status: 400 }
      );
    }

    const { principal, rate, tenure } = body;
    const calculation = calculateEMI(principal, rate, tenure);

    return NextResponse.json({
      success: true,
      ...calculation,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Calculation error' },
      { status: 500 }
    );
  }
}