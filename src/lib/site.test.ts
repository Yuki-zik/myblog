import { describe, expect, it } from "vitest";
import { SITE_AUTHOR_PROFILE, STRAVA_WIDGETS } from "./site";

describe("site author profile", () => {
  it("uses the official Strava activity and weekly summary widgets", () => {
    expect(STRAVA_WIDGETS.activity).toMatch(/^https:\/\/www\.strava\.com\/athletes\/117278635\/latest-rides\/[a-f0-9]+$/);
    expect(STRAVA_WIDGETS.summary).toMatch(/^https:\/\/www\.strava\.com\/athletes\/117278635\/activity-summary\/[a-f0-9]+$/);
  });

  it("links to the author's Strava athlete profile without inventing a follower count", () => {
    const strava = SITE_AUTHOR_PROFILE.socialNetworks?.find((network) => network.id === "strava");

    expect(strava).toMatchObject({
      label: "Strava",
      href: "https://www.strava.com/athletes/117278635",
      description: "A - Znk"
    });
    expect(strava?.substats).toBeUndefined();
    expect(strava?.statValue).toBeUndefined();
  });

  it("uses the current Telegram channel for its link and subscriber count", () => {
    const telegram = SITE_AUTHOR_PROFILE.socialNetworks?.find((network) => network.id === "telegram");

    expect(telegram).toMatchObject({
      href: "https://t.me/A_Zn_k",
      description: "@A_Zn_k",
      substats: { source: "telegram", key: "A_Zn_k" }
    });
  });
});
