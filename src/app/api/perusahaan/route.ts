// import { NextResponse } from 'next/server';
// import { PerusahaanRepository } from '@/modules/perusahaan/perusahaan.repository';

// export async function GET() {
//   try {
//     const repo = new PerusahaanRepository();
//     const data = await repo.findAll();
    
//     return NextResponse.json({
//       success: true,
//       data
//     });
//   } catch (error) {
//     console.error('API Perusahaan Error:', error);
//     const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
//     return NextResponse.json({
//       success: false,
//       message: errorMessage
//     }, { status: 500 });
//   }
// }
