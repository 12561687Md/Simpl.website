# Proof

A client's name goes on this site only after they have said yes in writing, and
only for what they said yes to. This folder is where that yes is recorded.

One file per client, `proof/<slug>.yml`. The slug is the one in
`tools/client_knowledge.txt`. No file means the name cannot appear anywhere in
`app/`, `content/` or `public/`, and the commit is blocked.

```yml
client: The name as they write it
approved_by: Name, their title at the client
approved_on: 2026-12-31
evidence: Email "Re: case study" from them, 2026-12-31, in Gmail
allows: name, logo
```

**There is no proof file today, and that is deliberate.** No client is named
anywhere on this site. The one case study, `/success-stories/network-integrator`,
describes its client by trade and region only. A story does not need a name to
be true, and an anonymous one cannot be read by another client as us selling
their build to their competitors.

## The fields

| Field | What it has to be |
|---|---|
| `client` | The client's name as they write it. |
| `approved_by` | A person at the client who can speak for them. Not us. |
| `approved_on` | The date they said yes. |
| `evidence` | Where the written yes lives, specifically enough to open: an email subject and date, a signed file, a ticket. |
| `allows` | What they approved, from `name`, `logo`, `testimonial`, `metrics`. |

## What each permission covers

- **name** shows the client is a client. Needed before the name appears at all.
- **logo** puts their mark on the site.
- **testimonial** quotes them. The guard treats any quotation near the name as a
  testimonial, so a line with a quote needs this.
- **metrics** states a number about their business: a dollar figure, a
  percentage, a multiple. The guard treats any of those near the name as a
  metric.

A client who approved `name` has not approved a quote or a number. Ask again.

## The rule behind it

Written 2026-12-31, after a client read their own work on our public pages as
us selling their build to their competitors. The pages that went up had no
signed-off case study behind them. We stop jumping the gun.

Approval is not a verbal yes on a call, and it is not us deciding the client
would probably be fine with it. It is something you can open and read back.
If it does not exist, the page does not ship.

Their trade is separate and stricter. A client's trade knowledge, the things we
only know because they taught us on their job, never goes on this site, with or
without a proof file. Those terms are the `knowledge` lines in
`tools/client_knowledge.txt`.
