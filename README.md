# yaml-key-sort pilot target

This repository holds an intentionally incomplete Phase 1 pilot target for the public `yaml-key-sort` process boundary.

The pinned bootstrap target supports only:

```text
node cli.mjs --help
```

It prints exactly:

```text
Usage: yaml-key-sort < input.yaml
```

All other argument vectors are intentionally unsupported and exit 2. This limitation is deliberate: pilot verification must distinguish the supported help behavior from unsupported behavior. The target is not a complete product and its pilot observations are not requirement-acceptance evidence.
