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

    const supabase = await createServiceClient();

    // Jika alumni, tampilkan data pribadi
    if (userRole === 'alumni') {
      const { data: tracerData, error } = await supabase
        .from("tracer_study")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        data: tracerData,
      });
    }

    // Jika admin, tampilkan statistik agregat
    if (userRole === 'admin') {
      const { data: alumniStats } = await supabase
        .from("statistik_alumni")
        .select("*")
        .order("angkatan", { ascending: false });

      const { data: unemploymentReport } = await supabase
        .from("laporan_pengangguran")
        .select("*")
        .order("angkatan", { ascending: false });

      const { data: activeJobs } = await supabase
        .from("lowongan_aktif")
        .select("*")
        .limit(10);

      return NextResponse.json({
        success: true,
        data: {
          alumniStats,
          unemploymentReport,
          activeJobs,
        },
      });
    }

    return NextResponse.json(
      { success: false, error: "Access denied" },
      { status: 403 }
    );
  } catch (error) {
    console.error("Tracer stats error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}