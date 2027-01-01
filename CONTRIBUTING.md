# Updating the guide

Edit [the catalog](./data/cases.json) on a branch. Keep post IDs as strings. The source of each record is the X status at the credited handle and numeric ID. Record the original posting minute with its UTC offset. The first edition uses UTC+08. Preserve the order and append new entries.

- Link the earliest public source you can establish. Check the handle and model label. Mark uncertainty explicitly. Preserve corrections and link related coverage in the note where useful
- Use one editorial topic per post. Choose report, showcase, relay, opinion or uncertain according to the evidence. The labels describe provenance. None implies a reproduced result
- Write short English, Simplified Chinese and Traditional Chinese summaries. Pair each with a small original exercise that has a checkable outcome. Keep creator claims separate and do not infer an underlying model from video format
- Use your own illustrations. Do not attach third-party footage, music, screenshots, unpublished notes, private data or credentials. Contact the maintainers through a repository issue for corrections or removal

Run with Node 24 or later. No dependencies or network access are needed

```sh
node scripts/build.mjs
node scripts/build.mjs --check
```

Review all three rendered editions and their links. Only link to live destinations. The checks cover formatting, timestamps, unique IDs, anchors, attribution parameters and generated file drift. They cannot confirm that a post remains accessible or verify an author’s claims

No license to third-party posts or media is granted by this collection
