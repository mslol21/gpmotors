import { NextResponse } from 'next/server';
import { MOCK_VEHICLES } from '@/data/vehicles';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const brand = searchParams.get('brand');
  const category = searchParams.get('category');

  let results = [...MOCK_VEHICLES];

  if (brand) {
    results = results.filter((v) => v.brand.toLowerCase() === brand.toLowerCase());
  }

  if (category) {
    results = results.filter((v) => v.category.toLowerCase() === category.toLowerCase());
  }

  return NextResponse.json({
    success: true,
    count: results.length,
    data: results,
  });
}
