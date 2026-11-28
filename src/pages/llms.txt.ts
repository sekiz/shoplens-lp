import type { APIRoute } from 'astro';
import { llmsIndex } from '@/lib/llms';
import { getPosts } from '@/lib/blog';

export const GET: APIRoute = async ({ site }) =>
  new Response(llmsIndex(site!, await getPosts()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
