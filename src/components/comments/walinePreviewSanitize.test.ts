import { afterEach, describe, expect, it, vi } from "vitest";
import { init } from "@waline/client";

describe("@waline/client preview sanitization (GHSA-crj3-q72p-ggqm)", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("sanitizes raw HTML and event handlers inside the live markdown preview", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(JSON.stringify({ errno: 0, errmsg: "", data: { count: 0, data: [], page: 1, pageSize: 10, totalPages: 0 } }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
      ),
    );

    const container = document.createElement("div");
    document.body.appendChild(container);

    const instance = init({
      el: container,
      serverURL: "https://comments.example.com",
      path: "/posts/xss-regression",
      login: "disable",
      emoji: false,
      reaction: false,
      search: false,
      pageview: false,
    });

    try {
      const editor = container.querySelector<HTMLTextAreaElement>("textarea.wl-editor");
      expect(editor).not.toBeNull();

      editor!.value =
        '<img src="x" onerror="window.__wlXss=1"><script>window.__wlXss=2</script><form><input value="x"></form><style>body{display:none}</style>**safe**';
      editor!.dispatchEvent(new Event("input", { bubbles: true }));

      await new Promise((resolve) => setTimeout(resolve, 60));

      const preview = container.querySelector<HTMLElement>(".wl-preview .wl-content");
      expect(preview).not.toBeNull();
      expect(preview!.innerHTML).toContain("<strong>safe</strong>");
      expect(preview!.innerHTML).not.toMatch(/onerror/i);
      expect(preview!.querySelector("script")).toBeNull();
      expect(preview!.querySelector("form")).toBeNull();
      expect(preview!.querySelector("input")).toBeNull();
      expect(preview!.querySelector("style")).toBeNull();
      expect((window as unknown as { __wlXss?: number }).__wlXss).toBeUndefined();
    } finally {
      instance?.destroy();
    }
  });
});
