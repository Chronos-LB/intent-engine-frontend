// Liveness/readiness probe target for Kubernetes (see deploy/k8s/intent-engine-frontend.yaml).
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    { status: "ok" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
