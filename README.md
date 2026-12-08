# make-fun-repost-bounty

Entry for a make.fun X repost bounty.

`POSTS.json` lists the four X posts submitted for this bounty:

- https://x.com/lh6000248541418/status/2130279968810958993
- https://x.com/lh6000248541418/status/2130280098750488838
- https://x.com/lh6000248541418/status/2130280227310104709
- https://x.com/lh6000248541418/status/2130280327398711724

## Run

Node 22 or later, standard library only:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POSTS.json` and copies it to `out/POSTS.json`.

## License

MIT
