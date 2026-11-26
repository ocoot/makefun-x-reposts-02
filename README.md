[![make.fun bounty: makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![make.fun rank for ocoot/makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02/ocoot/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard)
[![make.fun reward for ocoot/makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02/ocoot/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

# makefun-x-reposts-02 entry

Hand-in repository for the make.fun bounty "Get the most reposts and likes on make.fun's newest X posts".

POSTS.json lists the entrant's X posts, each quoting or replying to a different make.fun pool post.
main.ts copies POSTS.json from MAKEFUN_BOT_DIR to MAKEFUN_OUTPUT_DIR byte-for-byte.

Run locally:
  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
