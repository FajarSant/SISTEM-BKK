import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/session-actions";
import { verifySessionToken } from "@/lib/session";

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    let userId = session?.pengguna_id;
    let userRole = session?.peran;
    
    if (!userId) {
      const authHeader = request.headers.get('Authorization');
      const token = authHeader?.split(' ')[1];
      if (token) {
        const payload = verifySessionToken(token);
        userId = payload?.pengguna_id;
        userRole = payload?.peran;
      }
    }
    
    if (!userId || userRole !== 'admin') {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const supabase = await createServiceClient();
    const searchParams = request.nextUrl.searchParams;
    const limit = Number(searchParams.get("limit")) || 10;

    const { data: applications, error } = await supabase
      .from("lamaran")
      .select(`
        id,
        status,
        tanggal_lamar,
        pengguna:pengguna_id (
          id,
          nama,
          nisn,
          jurusan
        ),
        lowongan:lowongan_id (
          id,
          judul,
          perusahaan:perusahaan_id (
            id,
            nama
          )
        )
      `)
      .order("tanggal_lamar", { ascending: false })
      .limit(limit);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: applications,
    });
  } catch (error) {
    console.error("Recent applications error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}