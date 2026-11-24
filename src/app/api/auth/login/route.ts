import { NextRequest } from 'next/server';
import { compare } from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';
import { loginSchema } from '@/lib/validators';
import { redirectTo, sameOrigin, safeNext } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req))return new Response('Forbidden',{status:403});
  const form=await req.formData();const result=loginSchema.safeParse({email:form.get('email'),password:form.get('password')});
  if(!result.success)return redirectTo(req,'/login?error=credentials');
  const user=await prisma.user.findUnique({where:{email:result.data.email}});
  if(!user||!await compare(result.data.password,user.passwordHash))return redirectTo(req,'/login?error=credentials');
  await createSession(user.id);return redirectTo(req,safeNext(form.get('next')));
}
