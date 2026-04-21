import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 400,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function handleError(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
        code: error.code,
      },
      { status: error.statusCode }
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        success: false,
        message: 'Validation failed',
        errors: error.issues.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        })),
      },
      { status: 400 }
    );
  }

  // Handle Supabase errors if any
  if (typeof error === 'object' && error !== null && 'code' in error && 'message' in error) {
    const supabaseError = error as { code: string; message: string };
    return NextResponse.json(
      {
        success: false,
        message: supabaseError.message,
        code: supabaseError.code,
      },
      { status: 400 }
    );
  }

  console.error('[Unhandled Error]:', error);
  return NextResponse.json(
    {
      success: false,
      message: 'Internal Server Error',
    },
    { status: 500 }
  );
}
