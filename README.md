# makefun-boost-x-23des

[![make.fun](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261223-2000/Albertard/makefun-boost-x-23des/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261223-2000/Albertard/makefun-boost-x-23des/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261223-2000)
on [make.fun](https://make.fun): quote posts from @Albertardira_, each
answering a different recent post by [@makefunai](https://x.com/makefunai),
each carrying make.fun, a tag of @makefunai, and one play code, with a like on
every make.fun post answered. The quote addresses live in `POSTS.json`:

- https://x.com/Albertardira_/status/2135892701388455939
- https://x.com/Albertardira_/status/2135892978137018712
- https://x.com/Albertardira_/status/2135893181577539999
- https://x.com/Albertardira_/status/2135893378642681943

## Program

`main.ts` (Node 22, standard library only) validates `POSTS.json` — one to
four distinct X status addresses from one account — and writes a copy plus a
deterministic `receipt.txt` to the output directory. No network needed:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
