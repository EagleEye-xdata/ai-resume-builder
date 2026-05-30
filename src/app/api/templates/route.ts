import { resumeTemplates } from "@/features/templates/services/template-catalog";
import { ok } from "@/lib/http/server-response";

export async function GET() {
  return ok(resumeTemplates);
}
