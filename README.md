# The Software Updates — Name the Robot Band

[![make.fun](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
[![rank](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/berkahmuse/robot-band-1126-syukuran/rank.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
[![reward](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/berkahmuse/robot-band-1126-syukuran/reward.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)

Entry for the [Name the Robot Band](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
competition on [make.fun](https://make.fun).

## The entry

> The Software Updates — hit single 'Restart to Apply Changes.' Nobody asked for them, everybody gets them anyway.

A band of robots that are, literally, software updates: the one thing every
device — and every robot — is forced to install. The name is the joke, the
hit single doubles it ("Restart to Apply Changes" is both an update's
demand and a breakup line), and the closer lands a third beat: nobody asked
for them, everybody gets them anyway. Observational humor, not a pun —
a name you could actually repeat to a friend.

## How it works

`main.ts` is a deterministic program: it writes the entry text above to
`/output/entry.txt` — the same bytes on every run. No network, no secrets,
no input.

Run it locally:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
