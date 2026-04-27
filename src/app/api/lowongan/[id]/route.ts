// app/api/lowongan/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    console.log('Fetching lowongan with ID:', id);
    console.log('ID type:', typeof id);
    console.log('ID length:', id.length);

    const supabase = await createClient();

    // Gunakan maybeSingle() bukan single()
    const { data, error } = await supabase
      .from('lowongan')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    console.log('Query result:', { 
      hasData: !!data, 
      error: error?.message,
      dataId: data?.id 
    });

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { success: false, message: 'Database error', error: error.message },
        { status: 500 }
      );
    }

    if (!data) {
      // Coba cek semua data yang ada
      const { data: allData } = await supabase
        .from('lowongan')
        .select('id, judul')
        .limit(10);
      
      console.log('Available IDs:', allData?.map(d => d.id));
      
      return NextResponse.json(
        { 
          success: false, 
          message: 'Lowongan tidak ditemukan',
          available_ids: allData?.map(d => d.id) || [],
          your_id: id
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { success: false, message: String(error) },
      { status: 500 }
    );
  }
}