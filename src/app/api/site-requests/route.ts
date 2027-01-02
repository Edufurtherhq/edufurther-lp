import { isRow, sendRequest } from '@/lib/backend';
import { isRobot } from '@/lib/botCheck';
import { formOn } from '@/lib/config/env';
import {
  answersFrom,
  checkRequest,
  isRequestKind,
  requestBody,
  TRAP,
  type Answers,
} from '@/lib/siteRequests';

/** Far more than the longest form. */
const MAX_LENGTH = 12_000;

const nothing = (status: number, headers?: HeadersInit) => new Response(null, { status, headers });

/** Only a page of ours may use this. Browsers always say which site a POST comes from. */
function fromOurPage(headers: Headers): boolean {
  const origin = headers.get('origin');
  return origin !== null && URL.parse(origin)?.host === headers.get('host');
}

/** The answers as sent, or null for anything that is not a form of ours. */
async function answersIn(request: Request): Promise<Answers | null> {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return null;
  if (Number(request.headers.get('content-length')) > MAX_LENGTH) return null;
  const sent = await request.text();
  if (sent.length > MAX_LENGTH) return null;
  try {
    const body: unknown = JSON.parse(sent);
    return isRow(body) ? answersFrom(Object.entries(body)) : null;
  } catch {
    return null;
  }
}

/**
 * Takes a form from our own pages and passes it to the backend with the secret, so the browser
 * never needs one. Answers 202, or 422 with what to fix by field, or 403 to a
 * robot, or 429, or 502.
 */
export async function POST(request: Request): Promise<Response> {
  if (!fromOurPage(request.headers)) return nothing(403);
  const answers = await answersIn(request);
  if (!answers) return nothing(400);
  const { kind } = answers;
  if (!isRequestKind(kind) || !formOn(kind)) return nothing(404);
  // A robot is told it worked.
  if (answers[TRAP]) return nothing(202);

  const errors = checkRequest(kind, answers);
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 422 });

  if (await isRobot(request.headers)) {
    console.warn(`Site request refused, from a robot: ${kind}`);
    return nothing(403);
  }

  // Vercel writes this header itself, over anything a visitor sent.
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
  const result = await sendRequest(kind, requestBody(kind, answers), visitor);
  switch (result.is) {
    case 'sent':
      return nothing(202);
    case 'refused':
      return Response.json({ errors: result.errors }, { status: 422 });
    case 'too_many':
      return nothing(429, result.retryAfter ? { 'Retry-After': result.retryAfter } : undefined);
    case 'failed':
      return nothing(502);
  }
}
