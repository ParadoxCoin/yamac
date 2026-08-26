import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    const expectedUsername = process.env.ADMIN_USERNAME || 'admin';
    const expectedPassword = process.env.ADMIN_PASSWORD || 'parasut2026';

    if (username === expectedUsername && password === expectedPassword) {
      const response = NextResponse.json({
        success: true,
        message: 'Giriş başarılı',
        user: { username: expectedUsername },
      });

      // Set auth cookie valid for 7 days
      response.cookies.set({
        name: 'admin_auth',
        value: expectedPassword,
        httpOnly: false, // Accessible to client scripts if needed
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }

    return NextResponse.json(
      { error: 'Kullanıcı adı veya şifre hatalı!' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Giriş işlemi sırasında hata oluştu' },
      { status: 500 }
    );
  }
}
