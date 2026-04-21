import { NextResponse } from 'next/server';
import { PerusahaanRepository } from '@/modules/perusahaan/perusahaan.repository';

export async function GET() {
  try {
    const repo = new PerusahaanRepository();
    const data = await repo.findAll();
    
    return NextResponse.json({
      success: true,
      data
    });
  } catch (error: any) {
    console.error('API Perusahaan Error:', error);
    return NextResponse.json({
      success: false,
      message: error.message
    }, { status: 500 });
  }
}
