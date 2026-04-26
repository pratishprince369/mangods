import { readdir } from 'fs/promises';
import { join } from 'path';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const framesDir = join(process.cwd(), 'public', 'frames');
    const files = await readdir(framesDir);
    const count = files.filter((f) => f.endsWith('.webp')).length;
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: 0 });
  }
}
