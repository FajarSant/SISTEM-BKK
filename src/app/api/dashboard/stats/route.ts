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
    
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Cek apakah user adalah admin
    if (userRole !== 'admin') {
      return NextResponse.json(
        { success: false, error: "Access denied. Admin only." },
        { status: 403 }
      );
    }

    const supabase = await createServiceClient();

    // Ambil data user
    const { data: userData } = await supabase
      .from("pengguna")
      .select("nama, peran")
      .eq("id", userId)
      .single();

    // Statistik total pengguna
    const { count: totalSiswa } = await supabase
      .from("pengguna")
      .select("*", { count: "exact", head: true })
      .eq("peran", "siswa");

    const { count: totalAlumni } = await supabase
      .from("pengguna")
      .select("*", { count: "exact", head: true })
      .eq("peran", "alumni");

    // Statistik lowongan
    const { count: totalLowongan } = await supabase
      .from("lowongan")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true)
      .or(`tanggal_berakhir.is.null,tanggal_berakhir.gte.${new Date().toISOString().split('T')[0]}`);

    // Statistik lamaran
    const { data: applications } = await supabase
      .from("lamaran")
      .select("status");

    const stats = {
      totalSiswa: totalSiswa || 0,
      totalAlumni: totalAlumni || 0,
      totalLowongan: totalLowongan || 0,
      totalLamaran: applications?.length || 0,
      diterima: applications?.filter(a => a.status === "DITERIMA").length || 0,
      diproses: applications?.filter(a => a.status === "DIPROSES").length || 0,
      ditinjau: applications?.filter(a => a.status === "DITINJAU").length || 0,
      ditolak: applications?.filter(a => a.status === "DITOLAK").length || 0,
    };

    return NextResponse.json({
      success: true,
      data: {
        user: userData,
        stats,
      },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}