import type { APIRoute } from 'astro';
import { llmsFull } from '@/lib/llms';
import { getPosts } from '@/lib/blog';

export const GET: APIRoute = async ({ site }) =>
  new Response(llmsFull(site!, await getPosts()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
