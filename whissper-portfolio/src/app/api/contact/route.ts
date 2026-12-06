import { handleContactRequest } from '@/lib/server/contact-handler';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const methodHeaders = { Allow: 'OPTIONS, POST' };

function unsupported(request: Request) {
  return handleContactRequest(request);
}

export async function POST(request: Request) {
  return handleContactRequest(request);
}

export async function GET(request: Request) {
  return unsupported(request);
}

export async function PUT(request: Request) {
  return unsupported(request);
}

export async function PATCH(request: Request) {
  return unsupported(request);
}

export async function DELETE(request: Request) {
  return unsupported(request);
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: methodHeaders });
}

export function HEAD() {
  return new Response(null, { status: 405, headers: methodHeaders });
}
