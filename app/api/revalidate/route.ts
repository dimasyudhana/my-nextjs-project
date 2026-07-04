// app/api/revalidate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  try {
    // REQ 12.5 & TASK 13.3: Ambil token rahasia dari Authorization header atau custom header
    const authHeader = request.headers.get('Authorization');
    const secretToken = authHeader?.startsWith('Bearer ') 
      ? authHeader.substring(7) 
      : request.headers.get('x-revalidate-secret');

    const expectedSecret = process.env.REVALIDATE_SECRET;

    // REQ 12.5 & TASK 13.3: Return HTTP 401 jika secret token tidak cocok atau tidak disediakan
    if (!expectedSecret || secretToken !== expectedSecret) {
      return NextResponse.json(
        { message: 'Authentication failed. Invalid or missing secret token.' }, 
        { status: 401 }
      );
    }

    // Ambil payload body dari webhook Strapi
    const body = await request.json();
    const model = body?.model; // e.g., 'article' atau 'category'
    const entry = body?.entry; // Data model yang berubah

    // Jika dipanggil manual via path mentah (fallback sesuai skema task)
    const directPath = body?.path;

    if (directPath) {
      revalidatePath(directPath);
      return NextResponse.json({ revalidated: true, path: directPath, now: Date.now() });
    }

    if (!model) {
      return NextResponse.json({ message: 'Missing model type or path' }, { status: 400 });
    }

    // Strategi Revalidasi Jalur Otomatis Berdasarkan Model Konten yang Berubah
    if (model === 'article') {
      revalidatePath('/');
      revalidatePath('/articles');

      if (entry?.slug) {
        revalidatePath(`/articles/${entry.slug}`);
      }
      
      if (entry?.category?.slug) {
        revalidatePath(`/category/${entry.category.slug}`);
      }
    } 
    
    else if (model === 'category') {
      revalidatePath('/');
      revalidatePath('/articles');
      
      if (entry?.slug) {
        revalidatePath(`/category/${entry.slug}`);
      }
    }

    return NextResponse.json({ 
      revalidated: true, 
      now: Date.now(),
      message: `Cache for model [${model}] cleared successfully.` 
    });

  } catch (error) {
    return NextResponse.json(
      { message: 'Error executing on-demand revalidation', error: String(error) },
      { status: 500 }
    );
  }
}