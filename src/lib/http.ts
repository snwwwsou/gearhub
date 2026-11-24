import { NextRequest, NextResponse } from 'next/server';
export function sameOrigin(req:NextRequest) {
  const origin=req.headers.get('origin');
  try { return !origin || new URL(origin).host===req.nextUrl.host; } catch { return false; }
}
export function redirectTo(req:NextRequest,path:string){return NextResponse.redirect(new URL(path,req.url),303);}
export function fail(message:string,status=400){return NextResponse.json({error:message},{status});}
export function safeNext(value:unknown){return typeof value==='string'&&value.startsWith('/')&&!value.startsWith('//')&&!value.startsWith('/\\')?value:'/account';}
