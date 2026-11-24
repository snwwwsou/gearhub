import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
  const ids=(request.nextUrl.searchParams.get('ids')||'').split(',').filter(Boolean).slice(0,50);
  if(!ids.length)return NextResponse.json({products:[]});
  const products=await prisma.product.findMany({where:{id:{in:ids}},select:{id:true,name:true,slug:true,priceKopecks:true,stock:true,visual:true,accent:true,published:true}});
  return NextResponse.json({products},{headers:{'Cache-Control':'no-store'}});
}
