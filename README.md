# Pi Validator Observatory

A public-data dashboard that monitors the Pi Network mainnet chain and the
validator keys that actually sign consensus — using only official, publicly
readable endpoints. No permission from Pi is required, and no Pi account,
wallet, or API key is involved.

## What it shows

**Layer 1 — Chain health (live, via Horizon)**
- Latest ledger, protocol version, average ledger close time, transaction counts
- Trend chart of close intervals and transactions per ledger (updates every 5 seconds)
- Live event log, including protocol-version change alerts

**Layer 2 — Validator signing evidence (via history archive checkpoints)**
- The 7 validator public keys observed in SCP checkpoint files
- 3 are named `pi-core-team` in the public node configuration; 4 are unnamed
- Per-key SCP appearance counts and the 4-of-7 quorum threshold
- A plain-language transparency assessment of what is and is not publicly verifiable

## Data sources

| Source | Endpoint |
| --- | --- |
| Horizon API | `https://api.mainnet.minepi.com` |
| History archive | `https://history.mainnet.minepi.com` |
| Public node config | `PiCoreTeam/pi-node-docker` |

## Usage

Open `index.html` in a browser. Layer 1 works immediately because Horizon
allows cross-origin reads.

The history archive does not send CORS headers, so Layer 2 falls back to the
last verified checkpoint snapshot when the page is opened directly. For live
checkpoint parsing, deploy `worker-proxy.js` as a Cloudflare Worker (free
tier is enough) and set `HISTORY_PROXY` in `index.html` to the Worker URL.

## How Layer 2 works

Every 64 ledgers, the history archive publishes a checkpoint containing SCP
(consensus) messages. The dashboard downloads the checkpoint's `scp-*.xdr.gz`,
decompresses it in the browser, and counts occurrences of each known
validator key's raw bytes. Appearances include votes and quorum references —
they prove participation in consensus, not blocks produced.

## Disclaimer

This is an unofficial community project. It is not affiliated with, endorsed
by, or connected to Pi Network or the Pi Core Team. "Pi Network" is referenced
only to describe what the tool monitors. All chain data shown is public.

## License

MIT — see [LICENSE](LICENSE).
