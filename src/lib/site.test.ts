import { describe, expect, it } from "vitest";
import { SITE_AUTHOR_PROFILE } from "./site";

describe("site author profile", () => {
  it("uses the current Telegram channel for its link and subscriber count", () => {
    const telegram = SITE_AUTHOR_PROFILE.socialNetworks?.find((network) => network.id === "telegram");

    expect(telegram).toMatchObject({
      href: "https://t.me/A_Zn_k",
      description: "@A_Zn_k",
      substats: { source: "telegram", key: "A_Zn_k" }
    });
  });
});
