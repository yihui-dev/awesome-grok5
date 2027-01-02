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

## Review source availability

Keep [the review](./data/source-review.json) alongside the catalog. Recheck the post in X before changing availability. An unavailable post keeps its historical anchor and loses its outbound link. Count attachments from the post itself and keep quoted posts separate. Record every video or animated GIF reference, including duplicates. Every item in the current sameMedia list has one attachment. For a post with both unique and repeated clips, review the individual clips before updating the count

Use sameMedia to point to the earlier credited source, contextOnly for ambiguous versions or reaction GIFs, stillOnly for a recording too short to demonstrate motion and origin for a separately verified media credit. Keep the full set of source records in this repository and maintain the ordered originalMedia list for the Skillry gallery. Exclude secondhand reports and uncertain sources from that list. Record any comparison clips that belong to another model under referenceVideos, keyed by post ID and attachment ID. For example, the rally comparison has two videos, but only the second is a Grok 5 result. The gallery counts clips separately and groups still images from the same post. Reviewing a post grants no rights to redistribute it

## Gallery

Keep [the media index](./data/media.json) aligned with the reviewed Skillry gallery. Each selected status has one entry per approved attachment in source order. Store only its public content hash and duration in seconds (zero for photos). Give each clip in multi-video posts a distinct title in all three languages. Never commit media binaries or private archive paths

Check the public cover and silent MP4 rendition before adding a video. The About website and the link under the title point to the Grok 5 gallery on Skillry. The six featured covers and titles open the matching player in the reader’s language. Use the stable gallery key in the video parameter and keep the four attribution parameters specific to each placement. Check the player is live before featuring a clip. Durations and regular video covers link directly to silent MP4s. Author handles and photo covers open the original X status. All remaining works are grouped by topic, newest first. Keep the original order of clips within a post. Longer notes and exercises stay in collapsible sections below
