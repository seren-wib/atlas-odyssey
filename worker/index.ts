import { handleApi, type Env } from "./api";
import { claudeSuggester } from "./suggest";
import { claudeTutor } from "./tutor";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return handleApi(request, env, claudeSuggester, claudeTutor);
    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
