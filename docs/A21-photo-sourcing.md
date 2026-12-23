# A21 Photo sourcing plan

Purpose: how to get real, usable, non-AI-looking photos fast. This replaces any idea of downloading his pictures from the internet. **I did not download or collect photos of him, and this pack contains no image links to copy.** Photos in news articles belong to the photographers and outlets; using them without a licence is infringement and a reputational risk for a public figure's own site. Using AI-generated likenesses is also not allowed (docs/08).

## Fastest legitimate routes (ordered by speed)
1. **His office / media team** (same-day if asked directly): ask for the original high-resolution files from official events, with photographer names. Most offices already have these from Keep Fit Lagos, party events and press releases. This is the best source and the only one for the hero image. Use the request message below.
2. **Commissioned shoot** (1 day): one portrait session (2-3 outfits, indoor and outdoor, 40 minutes) plus coverage of the next Keep Fit Lagos edition. Use a local photographer under a written agreement that gives the client usage rights. Budget TBD `TODO(content)`.
3. **Licensing from outlets or photographers** who already covered his events. The articles in `data/sources-addendum.csv` show where events were covered; contact the outlet's picture desk, ask for licence terms and price. Names of photographers are not given in the sources we opened.
4. **Official government channels** (Lagos State press and sports offices): request press-pack images, with written permission to use on a personal site.
5. **Participants' photos**: only with written consent (and parent/guardian consent for minors).

## Where his events appear (to help the team locate who photographed them; not for downloading)
Keep Fit Lagos editions (S1-S5), Showtime Flag Football (S6), Ikorodu City visit (S8). Use those pages only to identify dates and outlets.

## Request message to his team (copy and send)
"Hello, we are building Hon. Orimoloye's website. Please send original, full-resolution photos (not WhatsApp-compressed) with: (1) a landscape portrait of at least 2400 px wide with space on the left of the frame; (2) a vertical portrait; (3) 2 headshots with plain background; (4) 15-20 event photos from the last 12 months, especially Keep Fit Lagos and sports events. For each: place, event, month and year, photographer's name, and written permission to publish. Please send by Google Drive link or email attachment."

## Photo checklist before use
Original file ≥2400 px (hero) · permission in writing · photographer credit · caption `PLACE · EVENT · MONTH YEAR` · alt text · consent for identifiable participants · no minors without guardian consent · strip GPS data · no watermark of another outlet.

## Until photos arrive (so the build is not blocked)
- Use the placeholder panel (docs/08).
- For non-person decoration only (a fitness mat, a pitch, a basketball), the team may use images from sources with a clear free-to-use licence (for example Unsplash or Pexels). Check each licence on its page at download time, keep a record in `data/image-licences-addendum.csv`, and replace them with his own event photos when available. Avoid stock images of crowds or of people posed as him or his supporters.
- Never ship a stock or placeholder image as if it were an event photo.

## Image licence log
Create `data/image-licences-addendum.csv` with columns: file, subject, source/photographer, licence or permission, date obtained, caption, alt text. The AI tool must refuse to add an image that is not in this log.
