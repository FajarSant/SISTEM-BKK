// src/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET!

export async function POST(request: NextRequest) {
  try {
    const { nisn, password } = await request.json()

    // Validasi input
    if (!nisn || !password) {
      return NextResponse.json(
        { success: false, message: 'NISN dan password wajib diisi' },
        { status: 400 }
      )
    }

    console.log('Login attempt for NISN:', nisn)

    // Panggil fungsi login dari database
    const { data, error } = await supabase.rpc('login', {
      p_nisn: nisn,
      p_password: password
    })

    console.log('Supabase response:', { data, error })

    if (error || !data || data.length === 0) {
      return NextResponse.json(
        { success: false, message: 'NISN atau password salah' },
        { status: 401 }
      )
    }

    const userData = data[0]
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: userData.user_id, 
        nisn: nisn, 
        peran: userData.peran,
        email: userData.email
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    // Return user data tanpa password
    const user = {
      id: userData.user_id,
      nama: userData.nama,
      peran: userData.peran,
      email: userData.email,
      angkatan: userData.angkatan,
      jurusan: userData.jurusan,
      status_saat_ini: userData.status
    }

    return NextResponse.json({
      success: true,
      user,
      token
    })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    )
  }
}