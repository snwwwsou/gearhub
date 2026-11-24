import { NextRequest } from 'next/server';
import { destroySession } from '@/lib/auth';
import { redirectTo, sameOrigin } from '@/lib/http';
export async function POST(req:NextRequest){if(!sameOrigin(req))return new Response('Forbidden',{status:403});await destroySession();return redirectTo(req,'/');}
