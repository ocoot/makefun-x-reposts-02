# makefun-x-reposts-02 entry

Hand-in repository for the make.fun bounty "Get the most reposts and likes on make.fun's newest X posts".

POSTS.json lists the entrant's X posts, each quoting or replying to a different make.fun pool post.
main.ts copies POSTS.json from MAKEFUN_BOT_DIR to MAKEFUN_OUTPUT_DIR byte-for-byte.

Run locally:
  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
