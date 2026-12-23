/**
 * Security, open source and practice stats. Numbers are snapshots:
 * update them when they change (last checked 2026-12-23).
 * PR states come from GitHub, not the OSCI dashboard (which counts
 * quality-passed PRs as merged before maintainers actually merge them).
 */

export interface Contribution {
  repo: string;
  title: string;
  state: "merged" | "open";
  url: string;
  /** Merged PRs get a full summary; open ones render as a compact line. */
  summary?: string;
  /** True for PRs made outside the OSCI program, so the heading's count stays accurate. */
  independent?: boolean;
}

/** Repos where only the merged-PR count is shown, with no per-PR claims. */
export interface CountedContribution {
  repo: string;
  merged: number;
  url: string;
}

export const contributionsProgram = "Open Source Connect India (OSCI 2026)";

export const contributions: Contribution[] = [
  {
    repo: "ersinkoc/phonebox",
    title: "Linux: two-finger scroll through the virtual touchpad",
    state: "merged",
    url: "https://github.com/ersinkoc/phonebox/pull/2315",
    independent: true,
    summary:
      "Found that browser back/forward swipes failed from the phone, proposed the fix in an issue, then built it: two-finger scroll is played as two moving fingers on the virtual touchpad, so apps get real touchpad scrolling with their own coasting and back/forward swipes. Agent (C#), phone panel (JS) and Android app (Kotlin) changes; fingers held long enough that no scroll becomes a tap; three CodeRabbit review rounds addressed; tested in Zen on Hyprland with a libinput trace.",
  },
  {
    repo: "ersinkoc/phonebox",
    title: "Linux: Trackpad gestures through a virtual touchpad",
    state: "merged",
    url: "https://github.com/ersinkoc/phonebox/pull/2294",
    independent: true,
    summary:
      "Proposed in an issue, then built: the phone Trackpad's 3/4-finger swipes, spread and pinch are replayed on a virtual multi-touch touchpad created through /dev/uinput (C# P/Invoke), so libinput recognises them and the desktop runs the user's own gesture bindings. Pure, device-free tests of the event sequence; tested on Hyprland with a libinput trace; review races (device lifecycle, failed lifts) fixed before merge.",
  },
  {
    repo: "ersinkoc/phonebox",
    title: "Docs: the Trackpad works on Wayland with ydotool 1.x",
    state: "merged",
    url: "https://github.com/ersinkoc/phonebox/pull/2284",
    independent: true,
    summary:
      "The guide said Wayland blocks the Trackpad's synthetic mouse input; tested on Hyprland that it works through ydotool 1.x and its ydotoold service, and corrected the line.",
  },
  {
    repo: "ersinkoc/phonebox",
    title: "Linux: turn the screens off on Hyprland",
    state: "merged",
    url: "https://github.com/ersinkoc/phonebox/pull/2258",
    independent: true,
    summary:
      "PhoneBox's built-in Screen Off key failed on Hyprland. It now tries hyprctl dispatch dpms off, then the Lua-config form Hyprland 0.57 needs, which refuses the old one with a nonzero exit. Unit tests cover both and their order; shipped in v0.13.0.",
  },
  {
    repo: "AnthropicBots/hiero-bot-py",
    title: "Bound progression API calls and fix bot/maintainer messages",
    state: "merged",
    url: "https://github.com/AnthropicBots/hiero-bot-py/pull/140",
    summary:
      "Stopped a FastAPI GitHub bot from walking a repo's whole PR history on every eligibility check: capped pagination, at most 5 concurrent review fetches, a 5-minute per-user stats cache, and a partial-result flag when a cap is hit.",
  },
  {
    repo: "AnthropicBots/hiero-bot-py",
    title: "Count a just-merged PR despite GitHub search lag",
    state: "merged",
    url: "https://github.com/AnthropicBots/hiero-bot-py/pull/150",
    summary:
      "Milestone celebrations were missed because GitHub Search hadn't indexed the merge yet. The bot now checks whether the merged PR is indexed and adds it to the count if not, before the stats are cached. Costs one extra search request per merge.",
  },
  {
    repo: "KanishJebaMathewM/Truxify",
    title: "Enforce min/max lockDuration in AtomicSwap.openSwap",
    state: "merged",
    url: "https://github.com/KanishJebaMathewM/Truxify/pull/16696",
    summary:
      "The swap contract accepted a lock duration of zero, so a sender could refund immediately and the recipient never had a real window to claim. Added 1-hour and 30-day bounds, checked before the hash lock is consumed so a rejected call doesn't burn it.",
  },
  {
    repo: "KanishJebaMathewM/Truxify",
    title: "Lazily create the OpenAI client so the voice service loads without a key",
    state: "merged",
    url: "https://github.com/KanishJebaMathewM/Truxify/pull/16935",
    summary:
      "A singleton built its OpenAI client at import time, so a missing API key crashed API startup and stopped two test suites from loading. The client is now created on first use, with a clear error only when a voice query runs.",
  },
  {
    repo: "AnthropicBots/hiero-bot-py",
    title: "Rotate mentor assignment by audit-log counts instead of login hash",
    state: "merged",
    url: "https://github.com/AnthropicBots/hiero-bot-py/pull/151",
    summary:
      "Mentor \"round-robin\" hashed the login, so the same contributor always got the same mentor. It now counts past assignments in the audit log and picks the least-assigned mentor, under a per-repo lock so two contributors onboarded at once don't land on the same person.",
  },
  {
    repo: "AnthropicBots/hiero-bot-py",
    title: "Revoke access for accounts missing from GitHub installations on sync",
    state: "merged",
    url: "https://github.com/AnthropicBots/hiero-bot-py/pull/152",
    summary:
      "Users removed from a GitHub App installation kept dashboard access, because sync only ever granted. Sync now pages through every installation and revokes the missing ones, but only when the list is complete: a failed page or the page cap leaves existing access alone.",
  },
];

export const counted: CountedContribution[] = [
  {
    repo: "SatyamPandey-07/WorkSphere",
    merged: 11,
    url: "https://github.com/SatyamPandey-07/WorkSphere/pulls?q=is%3Apr+author%3Avigneshwaran484+is%3Amerged",
  },
];

/** Upstream merged PRs in total (excludes PRs into my own forks). */
export const mergedTotal = contributions.filter((c) => c.state === "merged").length + counted.reduce((n, c) => n + c.merged, 0);

/** Of those, the ones made outside the OSCI program. */
export const mergedIndependent = contributions.filter((c) => c.state === "merged" && c.independent).length;

export interface CtfEntry {
  event: string;
  result: string;
  detail: string;
  url: string;
}

export const ctf: CtfEntry[] = [
  {
    event: "TUCTF 2026",
    result: "Team Hackerzz — 38th overall, 24th in the University bracket",
    detail:
      "Contributed 905 of the team's 1,175 points as $H4D0WKH4N — the top scorer on the team. Certificate of completion issued by TUCTF.",
    url: "https://github.com/vigneshwaran484/Cyber-Security",
  },
  {
    event: "Pointer Overflow CTF 2026",
    result: "Solo — 48/69 solved, bracket rank #112",
    detail:
      "UWSP Cybersecurity Division. Solved challenges across crypto, reverse, web, forensics, stego and exploit in the solo bracket; write-up credit linked on the POCTF profile (serial POCTF-2026-02323).",
    url: "https://pointeroverflowctf.com/verify/POCTF-2026-02323",
  },
  {
    event: "L3m0n CTF 2026 Qualifiers",
    result: "Team CYBORG_404 — 245th of 546",
    detail:
      "Amrita Vishwa Vidyapeetham / TIFAC-CORE in Cybersecurity. Online qualifiers; contributed 580 of the team's 1,397 points as SH4D0WKH4N.",
    url: "https://verify.l3m0nctf.xyz/L3M0N26-PAR-TVKBF/certificate.pdf",
  },
  {
    event: "Flag Hunt 2026",
    result: "Full clear, team CYBORK",
    detail:
      "I solved the web set myself: hidden DOM, console leaks, JWT decoding, a client-side login secret, localStorage privilege tampering, and a SQL-injection auth bypass.",
    url: "https://github.com/vigneshwaran484/Cyber-Security",
  },
  {
    event: "OverTheWire Bandit",
    result: "Levels 0–20 with writeups",
    detail: "SSH, file forensics, encodings, netcat and openssl, nmap port scanning, restricted shells and SUID escalation. Each writeup covers objective, concepts, commands and why.",
    url: "https://github.com/vigneshwaran484/bandit",
  },
];

export interface PracticeStat {
  value: string;
  label: string;
  detail: string;
  url: string;
}

export const practice: PracticeStat[] = [
  { value: "346", label: "LeetCode solved", detail: "162 easy · 145 medium · 39 hard", url: "https://leetcode.com/u/Vignesh484/" },
  { value: "1,828", label: "LeetCode contest rating", detail: "top 7.4%", url: "https://leetcode.com/u/Vignesh484/" },
  {
    value: "2,172",
    label: "SkillRack programs",
    detail: "Python, C, Java, C++, SQL",
    url: "https://www.skillrack.com/faces/resume.xhtml?id=506125&key=894e27d0773b7abdf6759f1cf5588fc459c733bb",
  },
];
