import { NextResponse } from 'next/server';
import mockData from '@/data/mockCart.json';

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return NextResponse.json(mockData);
}
