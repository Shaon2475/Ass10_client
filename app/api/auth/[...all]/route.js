import { auth, client } from '@/lib/auth';
import { toNextJsHandler } from 'better-auth/next-js';
const h = toNextJsHandler(auth);
// One failed MongoDB connection leaves the client closed for good, so (re)connect before every auth request (no-op when connected)
const withDb = (fn) => async (req) => {
  try { await client.connect().catch(() => client.connect()); }
  catch (e) { console.error('MongoDB connection failed:', e.message); return Response.json({ message: 'Database connection failed. Please try again.' }, { status: 503 }); }
  return fn(req);
};
export const GET = withDb(h.GET), POST = withDb(h.POST);
