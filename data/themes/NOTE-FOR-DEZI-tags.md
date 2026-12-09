# Note for Dezi: 2 new tags next to the themes (updated 9 Dec 2026, user rules 10:23 / 10:33)

**The 2 tags are ADDITIONS. They do not replace `theme` / `theme2`.** Theme columns, theme tables, format tables and signals are unchanged (`aggregates.json` is identical to the old one except for one new top-level key, `new_products`).

Field names are final, so you can build against them now. Data files are in `/workspace/ci/cmp/themes/`.

## post_labels.csv: 6 new columns at the end (all other columns untouched)
| column | values |
|---|---|
| `tag_launch` | `yes` / `no`: the FIRST post for the product on each channel (channel = page_column + platform, e.g. Cocomax Facebook, Cocomax TikTok) |
| `tag_new_product` | `yes` / `no`: the post names the product within `launch_date` .. `new_until`. Launch posts are always `yes` here too. Posts after `new_until` are `no`. Posts before `launch_date` are `no`, except a teaser that clearly names the product (teaser rule): `yes`, with no launch tag (Cocomax p016) |
| `product_id` | flavour-level id, e.g. `just_squeezed_pineapple_hom_suwan`; blank when no tag. A post with several flavours lists them separated by `;` (a post that names only the line gets all flavours of the line) |
| `product_name_th` | flavour-level Thai name (same `;` order) |
| `product_name_en` | flavour-level English name (same `;` order) |
| `tag_evidence_quote` | exact caption text that names the product (several products: quotes separated by ` || `) |

## new_products.json: one entry per FLAVOUR (16 entries, 10 lines)
`product_id, product_line, product_line_name_th, product_line_name_en, flavour_th, flavour_en, brand, page_column, name_th, name_en, name_en_source (brand / our_translation), name_en_source_url, aliases[], launch_date, launch_date_source ("first_launch_post_found" or "official"), launch_date_source_url, new_until (launch_date + 3 months), is_new_now (as of 2026-12-01), first_launch_post_url, collected_at`

Added by the 10:33 rules: `product_line` (group flavours and avoid double counting), `flavour_th`, `flavour_en`, and extras `launch_post_urls_by_channel`, `new_product_basis`, `name_en_source_note`.

Changed ids: `just_squeezed_by_tipco` is now a line with 2 flavour products; `unif_t_new_formula` is now a line with 3 flavour products; `if_coconut_milk_new_look` renamed `if_coconut_milk_new_formula`. Removed: `malee_power_plants`, `malee_coco_coconut_matcha`.

## aggregates.json: top-level `new_products`
- `unique_tagged_posts`, `unique_launch_posts`
- `products[]`: one per flavour, with `total_tagged_posts`, `launch_posts`, `posts_by_theme` (a post counts in each of its themes), `posts_by_platform`, `posts_by_page_column`, `posts[]` (url, post_id, post_date, platform, page_column, theme, theme2, tag_launch, product_ids)
- `product_lines[]`: one per line, same counts but **unique posts of the line** (a post naming 2 flavours counts once)

## Good to know
- Only a new flavour or new formula counts. New packaging, new look, new box, gift set and new pack size do not.
- Only products with a launch post found in our data are tagged. Launch posts before 2024-08-08 are not tagged yet (data will later go ~3 months further back).
- Unclear posts are not tagged; they are in `new_product_review.csv` (column `status`: open / closed).
- Rules: `METHOD.md`, sections "User rule 9 Dec 2026 10:02 ..." and "User rules 9 Dec 2026 10:33". Rebuild: `python3 apply_tags.py` then `python3 aggregate.py --all-windows`.
- Counts for a chosen date window should be filtered from `posts[].post_date` or from `post_labels.csv`; `new_products` covers all dates.
