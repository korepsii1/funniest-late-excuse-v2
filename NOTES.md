# Notes — Funniest Late Excuse v2

Bounty: `u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c` ($2, 1 paid place).
v1 ("Sorry I'm late — the barista spelled my name so wrong...") scored R1 #670/1,819 (53.5%).
v2 had to be genuinely new — no barista / name-on-cup angle.

## Round 1 — 12 candidates (all 118–145 chars, 1 sentence, 1 line)

1. Cat unplugged the router, sat on my laptop, filed a formal complaint. (123)
2. Front door learned a new lock combination, refused to negotiate. (118)
3. Calendar moved the meeting to yesterday, sent a thank-you note, marked me absent. (128)
4. Elevator delivered me to a floor this building legally does not have. (123)
5. Visitor system required a blood sample, two references, affidavit from my future self. (135)
6. Showed up at last Tuesday's meeting on time, waited forty minutes. (142)
7. Legs filed for independence, staged a sit-in on the stairs. (125)
8. Neighbour's parrot learned my ringtone, convinced the delivery driver I moved to Portugal. (136)
9. Goose stole my shoe, three-block chase, returned it with a smirk. (133)
10. Toaster launched a slice, smoke alarm, fire brigade insisted on a full debrief. (138)
11. GPS rerouted me through a wedding, a funeral, and a marathon. (130)
12. Woke up convinced it was Saturday, made pancakes, syrup ran out. (145)

### Round 1 rankings

- Groq: 1, 10, 9, 8, 5, 4, 11, 7, 2, 3, 6, 12
- OpenRouter: 8, 11, 3, 10, 1, 9, 5, 7, 4, 2, 6, 12
- Nvidia (judge model): 3, 11, 4, 5, 8, 1, 12, 10, 7, 9, 6, 2
- Cloudflare: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
- Cohere: 10, 1, 9, 7, 8, 5, 4, 11, 2, 3, 12, 6
- OVHcloud: 429 after retries — no vote.

Round 1 failed the bar: Nvidia #1 was #3 (calendar), but #3 was top-3 in only
2 of 5 other advisors (OpenRouter #3, Cloudflare #3; Groq #10, Cohere #10).
Rule: winner must be Nvidia #1 AND top-3 in a majority of the other advisors.
So a fresh round was built.

## Round 2 — 10 new candidates, different angles (120–154 chars)

1. Dog buried my car keys in the garden, pretended he never heard of keys. (120)
2. Smart speaker misheard 'set an alarm' as 'start a farm', explaining to a rooster I live in a flat. (150)
3. Pedestrian crossing button filed my request under 'sometime next week'. (150)
4. Coffee machine unionised overnight, refused to brew until I apologised for all the decaf. (126)
5. Umbrella inverted, turned into a sail, dragged me three streets the wrong way. (154)
6. Phone autocorrected the meeting address to a bakery, croissants started judging me. (132)
7. Street magician made my train ticket disappear, charged me for the encore. (121)
8. Pigeon landed on my head, declared it prime real estate, others formed a queue. (135)
9. Fridge light stayed on all night, I sat through its performance review. (142)
10. Reflection waved back half a second late, checking whether time was buffering. (139)

### Round 2 rankings

- Groq: 1, 5, 6, 2, 3, 4, 7, 8, 9, 10
- OpenRouter: 2, 4, 6, 10, 1, 3, 5, 9, 7, 8
- Nvidia (judge model): 2, 1, 7, 10, 9, 3, 8, 4, 5, 6
- Cloudflare: top 3 only — 1, 2, 3
- Cohere: 2, 1, 6, 7, 5, 10, 4, 8, 3, 9
- OVHcloud: response truncated at max tokens; provisional order in its
  reasoning was 3, 2, 4, 1, 6, 5, 7, 8, 10, 9 (counted as provisional only).

### Borda count, round 2 (10 pts for #1 … 1 pt for #10)

- #2 smart speaker / rooster: 55
- #1 dog / keys: 51
- #3 crossing button: 36
- #6 autocorrect / croissants: 31
- #4 coffee machine union: 29
- #5 umbrella sail: 26
- #7 magician: 25
- #10 reflection / buffering: 22
- #8 pigeon: 14
- #9 fridge light: 13

## Winner

**#2 — "Sorry I'm late — my smart speaker misheard 'set an alarm' as 'start a farm', and I've spent the morning explaining to a rooster that I live in a flat." (150 chars)**

Why: #1 at Nvidia (the judge model, z-ai/glm-5.3-flash) AND top-3 in a
majority of the other advisors — OpenRouter #1, Cloudflare #2, Cohere #1
(plus OVHcloud provisional #2; only Groq ranked it #4). Also the Borda
leader. Nvidia's reasons: alarm failing is the most justifiable lateness
premise in the set; three escalating jumps (misheard → farm → negotiating
with a rooster); the ending "explaining to a rooster that I live in a flat"
is the strongest twist; voice-assistant premise is current and the rooster
detail is specific, not generic.

## Catatan revisi

Setelah draf pertama, validasi `main.ts` diperketat: terminator kalimat
(`.`, `!`, `?`) harus tepat satu dan berada di akhir baris — em dash di
tengah kalimat tetap lolos, tapi dua kalimat atau kalimat tanpa penutup
ditolak. Ini penting karena gate bounty menghitung "tepat satu kalimat"
secara ketat; satu karakter titik yang terselip di tengah (mis. singkatan)
akan menggagalkan entry.
