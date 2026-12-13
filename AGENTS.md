# Architecture rules

- Public fact-only case studies reuse `CASE_STUDIES`; optional dates and portrait hero metadata prevent invented dates and misrepresented context photography.
- Case-study equipment identities are opt-in per entry with official source metadata; this prevents manufacturer assignments leaking into unrelated projects.
- Case-study customer logos use separate opt-in `clientIdentity` metadata with exact official asset sources, so customer branding does not imply equipment supply, partnership or endorsement.
- Homepage latest-project selection is explicit content metadata, so adding a case study does not silently replace curated projects.
- Opt-in `typeCover` uses one shared native typographic cover across project pages and cards; photo-free entries omit image structured data to avoid implying site photography.
- Optional case-study status is rendered on detail, listing and latest cards; in-progress projects cannot silently appear as completed work.
- Opt-in `heroPhoto.preserveFullScene` renders approved full-scene photos at their native aspect ratio; other case-study photo framing stays unchanged.
- Public project classification uses tested shared filter helpers; empty locations remain unassigned so unknown venues cannot inherit the legacy regional default.
- Shared coverage copy and runtime areaServed schemas use the service-area definitions in seoSchema; this keeps enquiry/footer copy and service metadata aligned without creating branch records.

- December photo quotes extend `submit-lead`, use bounded JSON/base64 and validated private `website-orders` uploads, and store the server-generated photo reference in the existing lead description; this avoids a second lead system or schema/security changes.
- Campaign-only email routing and idempotency stay server-owned; public clients cannot choose recipients, URLs or storage paths, and provider acceptance is not delivery confirmation.
- Project service badges reuse each CASE_STUDIES entry’s services through ProjectServices on listing and detail views; shared rendering prevents service assignments or presentation from diverging.
- The shared thumbnail/dialog gallery is scoped to Sun International, Tiger Brands, Capital Air, the short-stay solution showcase, SAPath and student accommodation rollout slugs and reuses existing photo metadata with a client-specific accessible description; other galleries retain their original rendering.
- Projects category filters use explicit PROJECT_CATEGORY_SLUGS membership in caseStudies.ts; categories are never inferred from prose, so support requests and AV work are not misclassified.
- Bundled portfolio photos live as exact bytes in `public/project-photos/` (manifest-verified, no recompression); CaseStudy compact gallery uses the `COMPACT_GALLERY_SLUGS` set, and `infoPanels` hold clearly labelled concept/range-feature content so it is never presented as project evidence.
- Homepage-only ink/signal/mustard tokens live in index.css + tailwind config and are used only by homepage sections; keeps the approved navy direction from leaking into global header/footer or other routes.
- Public floating WhatsApp is mounted only by Footer and reuses WhatsAppChooser; stickyContactRoutes suppresses the mobile duplicate where StickyContactBar already provides the chooser.
- Public mail functions (send-enquiry, send-quote-request) throttle via `_shared/mailQuota.ts` + service-role `consume_mail_quota` storing only salted hashes; customer auto-confirmations fail closed when the store is unavailable so repeat submissions cannot spam third-party inboxes.
- Director’s Desk letters are standalone pages with verbatim owner copy and exact-byte photos in `public/media/directors-desk/`; alt text describes scenes only, so people and places are never guessed.
