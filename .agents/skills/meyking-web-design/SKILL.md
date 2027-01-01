---
name: meyking-web-design
description: Design, critique, implement and test the Meyking custom packaging website. Use for homepage, product catalogue, industry pages, quotes, visual styling, accessibility, SEO and content presentation.
---

# Meyking web design

Read the root AGENTS.md first. It governs all deployment, CMS, package, and content decisions. This is a project-scoped design workflow, not authorization to publish or edit production data.

## Art direction

Design for a B2B purchasing manager buying custom packaging, not for a SaaS startup. Prioritize a clear product range, relevant photographs, trustworthy specifications, and a simple quotation path. Use current Meyking logo and approved photographs from Sanity or repository assets. A concept image may be illustrative, but do not publish invented products, client logos, awards, statistics or case studies.

Use the current brand blue as an anchor. The existing homepage-refresh palette (#0065B3, #00518F, #14202B, #5B6B79, #F3F7FA, #E2E8ED, #FFFFFF) is a candidate, not an approved replacement design. Review its original logo-derived values and typography before altering them. Choose one coherent visual direction: restrained editorial, industrial catalogue, or packaging studio. Show alternatives and obtain owner approval before rolling out a new direction.

Use a consistent alignment grid, clear hierarchy, readable typography, deliberate whitespace, square corners and thin rules. Photography should carry the visual interest. Use plain sentence-case headings and factual copy. Avoid gradients, glows, glass effects, pill badges, oversized empty heroes, repetitive feature grids, decorative icons, generic filler copy, simulated testimonials, gratuitous motion and stock SaaS imagery. Do not copy competitor layouts or use competitor assets.

## Workflow

1. Inspect both master and homepage-refresh; compare changes before selecting a base. Preserve existing components and avoid dependency changes. Read Sanity only; missing images remain hidden and must not crash rendering.
2. Identify the target audience, page purpose and primary action. Collect approved assets and content; don't guess business facts.
3. Produce alternative design concepts when a direction has not been approved. Treat concepts as visual drafts, not an actual deploy. Record the approved design direction, palette, typography, spacing, and key component patterns in a subsequent design-system document.
4. Implement small changes on a non-production branch using the current Gatsby 3, React 17, TypeScript, Material-UI 4 makeStyles stack. Reuse shared navigation, buttons, section layouts and product cards. Preserve existing URL structure unless redirects have been agreed. Request a quote from the relevant product context.
5. Check every page through a real browser at 1440, 1024, 768, 390 and 320 px widths. Test keyboard navigation, focus visibility, semantic headings, contrast, overflow, navigation, empty/missing content states, forms and image loading. Do not submit a real customer inquiry in a test. Compare desktop and mobile screenshots against approved art direction.
6. Review from two perspectives: visual quality and functional evidence. Record findings with screenshots, affected routes, severity and proposed fixes. Fix unacceptable findings and rerun checks. Do not claim a browser or build test was performed unless it actually ran.
7. Show the owner a non-production preview and the results of review. Ask before any merge or push to master, production content edits, infrastructure changes or publishing. Never run netlify deploy --prod.

## Review references

Use these upstream design skills as complementary references, not competing art directors. Read their current instructions and inspect any code before execution. Do not install packages or enable third-party hooks without separate review and approval; do not send private content or credentials to them.
- Impeccable: https://github.com/pbakaus/impeccable — critique, audit and refinement.
- Taste Skill: https://github.com/Leonxlnx/taste-skill — visual hierarchy, intentional art direction, photography and browser checks.
- UI/UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill — accessibility, responsive design and UX patterns.
- Web Design Guidelines: https://github.com/vercel-labs/agent-skills — accessibility and interface review.

Where an upstream recommendation conflicts with AGENTS.md, the approved Meyking design direction or the current stack, follow the project constraints. No imported third-party scripts are required for this workflow.

## Acceptance gate

Pass each item before calling a redesign complete:
- recognize Meyking as a custom packaging supplier and identify who it serves without scrolling;
- real approved product visuals, readable typography, intentional layout, no repetitive template styling;
- product/category/industry browsing and request-a-quote path work on desktop and phone;
- image fallback and no-image handling retained;
- meaningful titles, descriptions, alt text and headings; existing URLs preserved or redirected;
- no unverified sales/marketing claims, invented capabilities, unauthorized logos or private material;
- test build, browser screenshots and functional QA documented; owner approves preview before publishing.

If a test cannot run, report that limitation rather than presenting a proposed design as verified.
