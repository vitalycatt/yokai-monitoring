import { NextRequest, NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { CaptureSpiritRequestSchema, CaptureSpiritResponseSchema, type CaptureSpiritResponse } from '@/entities/spirit/model/schema';
import { spirits } from '../route';
import type { Spirit } from '@/entities/spirit/model/types';

// PATCH /api/spirits/capture - захватить духа
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedRequest = CaptureSpiritRequestSchema.parse(body);
    
    const spirit = spirits.get(validatedRequest.spiritId);
    
    if (!spirit) {
      return NextResponse.json(
        { error: 'Spirit not found' },
        { status: 404 }
      );
    }

    if (spirit.status === 'Captured') {
      return NextResponse.json(
        { error: 'Spirit already captured' },
        { status: 400 }
      );
    }

    // 30% вероятность ошибки
    if (Math.random() < 0.3) {
      return NextResponse.json(
        { error: 'Capture failed! The spirit escaped.' },
        { status: 500 }
      );
    }

    // Обновляем статус духа
    const updatedSpirit: Spirit = {
      ...spirit,
      status: 'Captured',
    };
    
    spirits.set(validatedRequest.spiritId, updatedSpirit);
    
    const response: CaptureSpiritResponse = {
      success: true,
      spirit: updatedSpirit,
    };
    
    const validatedResponse = CaptureSpiritResponseSchema.parse(response);
    
    return NextResponse.json(validatedResponse);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.issues },
        { status: 400 }
      );
    }
    
    console.error('Error capturing spirit:', error);
    return NextResponse.json(
      { error: 'Failed to capture spirit' },
      { status: 500 }
    );
  }
}

