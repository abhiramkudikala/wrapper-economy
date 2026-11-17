# Progress: v13-kayn Hypit test project

## Status: TEST COMPLETE (2026-11-13 ~23:00 IST) — WHISPERX VERIFIED 2026-11-14 ~00:00 IST

- Reference: reel-DZt2BtXPz8Q (v13 "kayn." branding reel, 16.09s, 720x1280).
- Build `bld_20261113T172004202Z_A32A695155` COMPLETE in 66s. Output
  `productions/v13-clone/runs/final.mp4` (720x1280, 30fps, 16.10s, $0).
- Full report: `../TEST-REPORT.md`. Skill: `~/workspace/custom-skills/hypit/SKILL.md`.
- Template notes: `productions/v13-clone/TEMPLATE.md`.

## WhisperX — READY (verified 2026-11-14 ~00:00 IST)

- First prepare run FAILED at the last step after ~89 min: NLTK `punkt_tab`
  download blocked by the egress proxy's SSRF filter (`[pathsec.urlopen]:
  SSRF attempt to restricted IP 198.18.132.242`). The venv itself (7.2GB,
  whisperx 3.8.6) had installed fine.
- FIX (works): `punkt_tab.zip` (4.3MB) downloaded with curl from
  raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/tokenizers/
  punkt_tab.zip and unzipped into
  `.../whisperx-whisperx.local-127.0.0.1%3A8765/nltk_data/tokenizers/` — the
  prepare script skips the download when the data is already on disk.
  Re-run prepare finished in ~3.5 min (venv check 0.6s + 360MB wav2vec2
  alignment model download at ~2.5MB/s). `hypit programs up --endpoint
  whisperx.local` → ready, PID 39734.
- `hypit transcribe references/v13/source.mp4 --language en --to
  references/v13/transcript-whisperx.json` → 52 words in 6 passages, 21.6s.
  Cross-check vs the faster-whisper transcript: 52/52 words identical;
  word-start times agree to mean 0.100s, max 0.233s (WhisperX runs ~0.16-0.23s
  later on 13 words — systematic, note it when choosing a timing source).
- Transcribe takes NO `--endpoint` flag (it uses the Runtime Profile's
  selected endpoint). Doctor shows `MANAGED_PROGRAM_DOWN` when the service is
  prepared but not started — run `hypit programs up` first.

## Open items

- Known render defects to fix in the next template iteration: text size 58 too
  big for the frame (mid-word wraps); stills extracted mid-slide-in sit low;
  end-card vertical placement; small "When" artifact at 7.0s; no text outline
  on the typo path (use caption-fine); audio needs a -14 LUFS post pass.
- No 1080x1920 build tested yet. No starburst-wipe transition yet.
- This project is TEST ONLY. Nothing here is published, posted, scheduled or
  queued. The reference's words/hook/topic are the creator's content and stay
  in this test folder.
