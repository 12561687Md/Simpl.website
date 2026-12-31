#!/usr/bin/env python3
"""Simpl content guard: no client's trade knowledge, and no client's name
without written proof, in anything this site publishes.

Why this exists. On 2026-12-31 a client opened simpl.pro and found the
workflow we had built for them written up on our own services pages and in a
blog post. They read it as us packaging their build to sell to their
competitors. They were right to. Nothing in this repo stopped it, because the
only commit guard we had ran in the backend repo, and this one had no hooks
at all.

Two checks, both read tools/client_knowledge.txt (plus the private name list,
see load_rules):

  knowledge  A client's own product or method in public content. Always
             blocked. No proof file makes it allowed: it is not ours to
             publish. The name of a TRADE we sell into is not on this list.

  proof      A client's name in public content, with no proof/<slug>.yml that
             allows that use. A name needs `name`, a quote needs `testimonial`,
             a number needs `metrics`, a logo needs `logo`. A proof file is a
             record of written approval from the client, not a note to self.

Runs in three places, so it cannot be skipped by accident:
  .githooks/pre-commit                      every commit on this machine
  .github/workflows/content-guard.yml       every push and every pull request
  python tools/content_guard.py --all       by hand, any time

Modes:
  --staged    (default) check the staged copy of added/changed files
  --all       check every tracked file, fail on everything
  --ci        check every tracked file, fail on anything NOT in the baseline,
              and fail when the baseline lists something already fixed
  --baseline  rewrite the baseline from what is found now
  --paths P   check these working-tree paths

Exit 1 and name the file, the line and the term when anything is blocked.

The baseline. On the day this was written the site already had 103 findings,
all of them the GPR, field-report and Noovis content coming down. A guard that
fails every build on day one gets switched off in a week, so the known debt is
frozen in tools/content_guard_baseline.txt instead. CI fails the moment
anything NEW appears, and fails again when the baseline lists something that is
already clean, so the file can only shrink. When it is empty, delete it.
"""

import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIST = os.path.join(HERE, "client_knowledge.txt")
PRIVATE_LIST = os.path.join(HERE, "client_names.local.txt")

# Only these are "published". Everything else in the repo is build plumbing.
PUBLIC = ("app/", "content/", "public/", "src/", "pages/", "components/", "lib/", "data/")

# Text we can read. A binary file cannot state a fact.
TEXT = (".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".md", ".mdx", ".json",
        ".txt", ".html", ".css", ".yml", ".yaml")


def git(*args):
    res = subprocess.run(["git", *args], capture_output=True)
    if res.returncode != 0:
        raise RuntimeError("git %s failed: %s" % (args[0], res.stderr.decode("utf-8", "replace")[:200]))
    return res.stdout


def root():
    return git("rev-parse", "--show-toplevel").decode().strip()


def staged_paths():
    out = git("diff", "--cached", "--name-only", "-z", "--diff-filter=ACMRT", "--no-renames")
    return [p for p in out.decode("utf-8", "replace").split("\0") if p]


def tracked_paths():
    return [p for p in git("ls-files", "-z").decode("utf-8", "replace").split("\0") if p]


def staged_text(path):
    res = subprocess.run(["git", "show", ":" + path], capture_output=True)
    if res.returncode != 0:
        return None
    return decode(res.stdout)


def decode(raw):
    if b"\0" in raw[:8192]:
        return None
    return raw.decode("utf-8", "replace")


def _read_rules(text, where, knowledge, clients, allow):
    for n, line in enumerate(text.splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        bits = [b.strip() for b in line.split(" :: ")]
        if bits[0] == "knowledge" and len(bits) == 3:
            knowledge.append((re.compile(bits[1], re.IGNORECASE), bits[2]))
        elif bits[0] == "client" and len(bits) == 3:
            clients.append((bits[1], re.compile(bits[2], re.IGNORECASE)))
        elif bits[0] == "allow" and len(bits) == 2:
            allow.append(bits[1])
        else:
            raise ValueError("%s line %d is not a rule: %s" % (where, n, line[:80]))


def load_rules():
    """-> (knowledge, clients, allow). Raises on a bad line: a rule file that
    silently half-loads is worse than no rule file.

    THIS REPO IS PUBLIC, so client_knowledge.txt names only clients already
    named on the live site. Every other client is a `client ::` line in the
    private list, which never lands here:

      locally   tools/client_names.local.txt   (gitignored)
      in CI     the CLIENT_NAMES secret, passed in as $CLIENT_NAMES

    The private list is OPTIONAL on purpose. A contributor without it still
    gets every knowledge rule and every public name; they just cannot be
    told about a client they were never supposed to know about. CI has the
    secret, so the full check still runs on every push and pull request.
    """
    knowledge, clients, allow = [], [], []
    with open(LIST, encoding="utf-8") as fh:
        _read_rules(fh.read(), LIST, knowledge, clients, allow)

    extra = os.environ.get("CLIENT_NAMES", "")
    if extra.strip():
        _read_rules(extra, "$CLIENT_NAMES", knowledge, clients, allow)
    elif os.path.exists(PRIVATE_LIST):
        with open(PRIVATE_LIST, encoding="utf-8") as fh:
            _read_rules(fh.read(), PRIVATE_LIST, knowledge, clients, allow)

    if not knowledge and not clients:
        raise ValueError("%s has no rules. Refusing to pass everything." % LIST)
    return knowledge, clients, allow


def published(path, allow):
    if any(path.startswith(a) if a.endswith("/") else path == a for a in allow):
        return False
    if not path.startswith(PUBLIC):
        return False
    return path.endswith(TEXT)


# ---------------------------------------------------------------- proof files

ALLOWS = ("name", "logo", "testimonial", "metrics")
REQUIRED = ("client", "approved_by", "approved_on", "evidence", "allows")


def read_proof(repo, slug):
    """A tiny flat `key: value` reader. No yaml dependency: this has to run in a
    pre-commit hook on a machine with nothing installed.
    Returns (fields, problems)."""
    fn = os.path.join(repo, "proof", slug + ".yml")
    if not os.path.exists(fn):
        return None, ["proof/%s.yml does not exist" % slug]
    fields, problems = {}, []
    with open(fn, encoding="utf-8") as fh:
        for line in fh:
            line = line.split("#", 1)[0].strip()
            if not line or ":" not in line:
                continue
            key, _, val = line.partition(":")
            fields[key.strip().lower()] = val.strip().strip("'\"")
    for key in REQUIRED:
        if not fields.get(key):
            problems.append("proof/%s.yml has no %s" % (slug, key))
    granted = {a.strip().lower() for a in fields.get("allows", "").replace(",", " ").split() if a.strip()}
    bad = granted - set(ALLOWS)
    if bad:
        problems.append("proof/%s.yml allows %s, which is not one of %s"
                        % (slug, ", ".join(sorted(bad)), ", ".join(ALLOWS)))
    fields["_granted"] = granted
    return fields, problems


# A quote near a client's name is a testimonial; a percentage or a dollar
# figure near it is a metric. Both need more than permission to use the name.
QUOTE = re.compile(r"[\u201c\u201d\"'].{15,}?[\u201c\u201d\"']", re.S)
METRIC = re.compile(r"(?:\$\s?[\d,]+|\b\d+(?:\.\d+)?\s?%|\b\d+x\b)", re.I)


def use_kind(line):
    """What the line does with the name, beyond saying it."""
    kinds = []
    if QUOTE.search(line):
        kinds.append("testimonial")
    if METRIC.search(line):
        kinds.append("metrics")
    return kinds


# ---------------------------------------------------------------- check

def check(repo, items, knowledge, clients, allow):
    """items: [(path, text)] -> [(key, path, line_no, reason)], at most one
    finding per file per rule. The key is the pattern, not the line number, so
    moving code around does not look like a new leak."""
    found = []
    proofs = {}
    for path, text in items:
        if text is None or not published(path, allow):
            continue
        lines = text.splitlines()
        for rx, whose in knowledge:
            for n, line in enumerate(lines, 1):
                m = rx.search(line)
                if m:
                    found.append(("%s\tknowledge\t%s" % (path, rx.pattern), path, n,
                                  'client knowledge "%s". %s' % (m.group(0).strip(), whose)))
                    break
        for slug, rx in clients:
            key = "%s\tclient\t%s" % (path, slug)
            if any(f[0] == key for f in found):
                continue
            for n, line in enumerate(lines, 1):
                m = rx.search(line)
                if not m:
                    continue
                if slug not in proofs:
                    proofs[slug] = read_proof(repo, slug)
                fields, problems = proofs[slug]
                if problems:
                    found.append((key, path, n, '"%s" named with no written approval on file. %s'
                                  % (m.group(0).strip(), problems[0])))
                    break
                granted = fields["_granted"]
                if "name" not in granted:
                    found.append((key, path, n, '"%s" named, but proof/%s.yml does not allow "name"'
                                  % (m.group(0).strip(), slug)))
                    break
                missing = [k for k in use_kind(line) if k not in granted]
                if missing:
                    found.append((key, path, n, '"%s" used with a %s, but proof/%s.yml allows only: %s'
                                  % (m.group(0).strip(), " and a ".join(missing), slug,
                                     ", ".join(sorted(granted)) or "nothing")))
                    break
    return found


# ---------------------------------------------------------------- baseline

BASELINE = os.path.join(HERE, "content_guard_baseline.txt")

BASELINE_HEAD = """\
# What was already wrong when the content guard was written, 2026-12-31.
#
# Every line is one finding the guard forgives, so that CI can fail on anything
# NEW from the first day instead of failing on all of it and being switched off.
# This file may only shrink. CI fails if a line here is already fixed: clean one
# up, delete its line, push. When the file is empty, delete it and the guard is
# simply on.
#
# One line per finding: <path> TAB knowledge|client TAB <pattern or slug>
"""


def load_baseline():
    try:
        with open(BASELINE, encoding="utf-8") as fh:
            return {ln.rstrip("\n") for ln in fh if ln.strip() and not ln.startswith("#")}
    except OSError:
        return set()


def write_baseline(found):
    with open(BASELINE, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(BASELINE_HEAD)
        for key in sorted({f[0] for f in found}):
            fh.write(key + "\n")


HOW_TO_FIX = (
    "\nFix one of these, never --no-verify:"
    "\n  - Take the client's trade out. It is theirs; we learned it on their job."
    "\n  - Get written approval, then record it in proof/<slug>.yml (see proof/README.md)."
    "\n  - If a term is genuinely ours and not theirs, change the rule in"
    "\n    tools/client_knowledge.txt and say in the commit message why.\n")


def report(found, title):
    print("\n%s" % title, file=sys.stderr)
    print("This site must not publish a client's trade, or a client's name without their\n"
          "written approval on file.\n", file=sys.stderr)
    for _key, path, n, why in found:
        print("  %s:%d\n      %s" % (path, n, why), file=sys.stderr)
    print(HOW_TO_FIX, file=sys.stderr)


def main(argv):
    mode = argv[0] if argv else "--staged"
    try:
        repo = root()
        os.chdir(repo)
        knowledge, clients, allow = load_rules()
        if mode in ("--all", "--ci", "--baseline"):
            items = [(p, decode(open(p, "rb").read())) for p in tracked_paths() if os.path.exists(p)]
        elif mode == "--paths":
            items = [(p, decode(open(p, "rb").read())) for p in argv[1:] if os.path.exists(p)]
        else:
            items = [(p, staged_text(p)) for p in staged_paths()]
        found = check(repo, items, knowledge, clients, allow)
    except Exception as exc:  # fail closed: a guard that errors must not pass the commit
        print("content guard could not run (%s). Blocked." % str(exc)[:300], file=sys.stderr)
        return 1

    if mode == "--baseline":
        write_baseline(found)
        print("Baseline written: %d finding(s) forgiven in %s"
              % (len({f[0] for f in found}), os.path.relpath(BASELINE, repo)))
        return 0

    if mode == "--ci":
        base = load_baseline()
        fresh = [f for f in found if f[0] not in base]
        fixed = sorted(base - {f[0] for f in found})
        if fresh:
            report(fresh, "BLOCKED by the Simpl content guard: %d NEW finding(s)." % len(fresh))
        if fixed:
            print("\n%d baseline line(s) are already clean. Delete them from %s so the"
                  "\nguard keeps getting stricter:\n" % (len(fixed), os.path.relpath(BASELINE, repo)),
                  file=sys.stderr)
            for key in fixed:
                print("  %s" % key.replace("\t", "  "), file=sys.stderr)
            print("", file=sys.stderr)
        if not fresh and not fixed:
            print("Content guard: clean. %d known finding(s) still on the baseline." % len(base))
        return 1 if (fresh or fixed) else 0

    if mode not in ("--all",):
        # A commit that touches a file carrying old debt is not the commit that
        # put it there. Block only what this change adds.
        found = [f for f in found if f[0] not in load_baseline()]
    if not found:
        return 0
    report(found, "BLOCKED by the Simpl content guard (tools/content_guard.py).")
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
