import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session-actions";
import { verifySessionToken } from "@/lib/session";

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    let userId = session?.pengguna_id;
    
    if (!userId) {
      const authHeader = request.headers.get('Authorization');
      const token = authHeader?.split(' ')[1];
      if (token) {
        const payload = verifySessionToken(token);
        userId = payload?.pengguna_id;
      }
    }
    
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const supabase = await createServiceClient();
    const limit = Number(request.nextUrl.searchParams.get("limit")) || 6;

    // Ambil jurusan user untuk personalisasi
    const { data: userData } = await supabase
      .from("pengguna")
      .select("jurusan")
      .eq("id", userId)
      .single();

    let query = supabase
      .from("lowongan")
      .select(`
        *,
        perusahaan:perusahaan_id (
          id,
          nama,
          logo
        )
      `)
      .eq("is_active", true)
      .or(`tanggal_berakhir.is.null,tanggal_berakhir.gte.${new Date().toISOString().split('T')[0]}`)
      .order("dibuat_pada", { ascending: false })
      .limit(limit);

    // Personalisasi berdasarkan jurusan
    if (userData?.jurusan) {
      query = query.or(`deskripsi.ilike.%${userData.jurusan}%,persyaratan.ilike.%${userData.jurusan}%,judul.ilike.%${userData.jurusan}%`);
    }

    const { data: recommendations, error } = await query;

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: recommendations,
    });
  } catch (error) {
    console.error("Recommendations error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}