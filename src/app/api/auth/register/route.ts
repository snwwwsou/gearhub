import { NextRequest } from 'next/server';
import { hash } from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';
import { registerSchema } from '@/lib/validators';
import { redirectTo, sameOrigin } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req))return new Response('Forbidden',{status:403});
  const form=await req.formData();const result=registerSchema.safeParse({name:form.get('name'),email:form.get('email'),password:form.get('password')});
  if(!result.success)return redirectTo(req,'/register?error=validation');
  if(await prisma.user.findUnique({where:{email:result.data.email},select:{id:true}}))return redirectTo(req,'/register?error=exists');
  const passwordHash=await hash(result.data.password,12);
  try{const user=await prisma.user.create({data:{name:result.data.name,email:result.data.email,passwordHash}});await createSession(user.id);return redirectTo(req,'/account');}
  catch{return redirectTo(req,'/register?error=exists');}
}
