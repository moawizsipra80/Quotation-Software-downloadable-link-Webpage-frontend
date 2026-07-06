import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  return handleProxy(req, await params);
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  return handleProxy(req, await params);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  return handleProxy(req, await params);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  return handleProxy(req, await params);
}

export async function OPTIONS() {
  const headers = new Headers();
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "*");
  return new NextResponse(null, { status: 200, headers });
}

async function handleProxy(req: NextRequest, params: { path?: string[] }) {
  try {
    const pathJoined = params && params.path ? params.path.join("/") : "";
    const searchParams = req.nextUrl.search;
    const targetUrl = `https://lnpjiipdybxvaqvkkyis.supabase.co/${pathJoined}${searchParams}`;

    console.log(`Proxying ${req.method} request to: ${targetUrl}`);

    // Clone only safe, allowed headers to prevent Supabase/Cloudflare from throwing 500 errors
    const headers = new Headers();
    const allowedHeaders = ["apikey", "authorization", "content-type", "x-client-info"];
    req.headers.forEach((value, key) => {
      if (allowedHeaders.includes(key.toLowerCase())) {
        headers.set(key, value);
      }
    });

    // Make sure apikey header is set if present in request, or default to the environment variable
    if (!headers.has("apikey")) {
      headers.set("apikey", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "");
    }

    let body: any = null;
    if (req.method !== "GET" && req.method !== "HEAD") {
      body = await req.text();
    }

    console.log("Cloned Headers to send to Supabase:");
    headers.forEach((value, key) => {
      console.log(`  ${key}: ${key.toLowerCase() === 'apikey' ? 'HIDDEN' : value}`);
    });
    console.log("Request Body:", body);

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: headers,
      body: body,
      cache: "no-store"
    });

    const responseText = await response.text();
    console.log(`Proxy response status: ${response.status}`);
    if (response.status >= 400) {
      console.log(`Proxy error response body: ${responseText}`);
    }

    const resHeaders = new Headers();
    response.headers.forEach((value, key) => {
      // Avoid forwarding content-encoding (like gzip) to prevent decoding issues
      if (key.toLowerCase() !== "content-encoding" && key.toLowerCase() !== "content-length") {
        resHeaders.set(key, value);
      }
    });

    // Add CORS headers to prevent browser blocks
    resHeaders.set("Access-Control-Allow-Origin", "*");
    resHeaders.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    resHeaders.set("Access-Control-Allow-Headers", "*");

    return new NextResponse(responseText, {
      status: response.status,
      headers: resHeaders
    });
  } catch (err: any) {
    console.error("Supabase proxy handler error:", err);
    return NextResponse.json({ error: err.message || "Proxy error" }, { status: 500 });
  }
}
