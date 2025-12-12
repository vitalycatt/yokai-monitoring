import { NextResponse } from 'next/server';
import { SpiritsListSchema } from '@/entities/spirit/model/schema';
import type { Spirit } from '@/entities/spirit/model/types';

// Моки духов в памяти
const spirits: Map<string, Spirit> = new Map([
  ['spirit-1', {
    id: 'spirit-1',
    name: 'Kitsune',
    threatLevel: 'Medium',
    location: 'Shibuya',
    status: 'Active',
  }],
  ['spirit-2', {
    id: 'spirit-2',
    name: 'Oni',
    threatLevel: 'High',
    location: 'Shinjuku',
    status: 'Active',
  }],
  ['spirit-3', {
    id: 'spirit-3',
    name: 'Tengu',
    threatLevel: 'Low',
    location: 'Harajuku',
    status: 'Active',
  }],
  ['spirit-4', {
    id: 'spirit-4',
    name: 'Yuki-onna',
    threatLevel: 'Critical',
    location: 'Roppongi',
    status: 'Active',
  }],
  ['spirit-5', {
    id: 'spirit-5',
    name: 'Kappa',
    threatLevel: 'Low',
    location: 'Akihabara',
    status: 'Active',
  }],
]);

// GET /api/spirits - получить список всех духов
export async function GET() {
  try {
    const spiritsList = Array.from(spirits.values());
    const validatedData = SpiritsListSchema.parse(spiritsList);
    
    return NextResponse.json(validatedData);
  } catch (error) {
    console.error('Error fetching spirits:', error);
    return NextResponse.json(
      { error: 'Failed to fetch spirits' },
      { status: 500 }
    );
  }
}

// Экспортируем spirits для использования в SSE endpoint и других route handlers
export { spirits };

