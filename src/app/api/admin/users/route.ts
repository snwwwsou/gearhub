import { NextRequest } from 'next/server';
import { Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { redirectTo, sameOrigin } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req))return new Response('Forbidden',{status:403});
  const admin=await requireAdmin();if(!admin)return new Response('Forbidden',{status:403});
  const form=await req.formData();const id=String(form.get('id')||'');const role=String(form.get('role')||'');
  if(!id||!Object.values(Role).includes(role as Role)||admin.id===id&&role!=='ADMIN')return redirectTo(req,'/admin/users');
  await prisma.user.update({where:{id},data:{role:role as Role}}).catch(()=>null);
  return redirectTo(req,'/admin/users');
}
