# Trust Center

- **URL:** https://trust.spoke.com/ (external subdomain, a hosted trust-centre page; page title "Trust Center - Spoke")
- **Linked from:** footer, Company > Trust Center
- **Note:** I read the top of the page, the controls summary, the sub-processor section and the first updates. The compliance-framework details in the middle were not fully captured.

---

## Part 1 — Information

### Header
- "Spoke's Trust Center" with a link back to Spoke.com
- Description: Spoke builds software products that make delivery more reliable, more efficient and more secure.
- Contact: **security@spoke.com**; link to the Privacy Policy; **Subscribe to updates** button
- Tabs/sections: **Overview, Compliance, GDPR, Resources**

### Resources (downloads)
- **SOC 2:** engagement letter from Vanta
- **DPA:** Data Processing Agreement (PDF)

### Controls (shown as "Updated X minutes ago")
Grouped lists with "View N more" links:
- **Infrastructure security** (18 more): unique production database authentication, restricted encryption-key access, unique account authentication
- **Organizational security** (9 more): asset disposal procedures, production inventory maintained, portable media encrypted
- **Product security** (2 more): data encryption, control self-assessments, penetration testing

### Sub-processors
Vendors that handle data, with category and country. Visible entries include **Cloudflare** (cloud monitoring and security, US), **Google Cloud Platform** (cloud provider, US) and **FullStory** (product and design, US). Some are only used when specific features (for example Dispatch or Connect) are activated. Full list at trust.spoke.com/subprocessors.

### Updates feed
- **Thu 30 Jul 2026, General:** published the full sub-processor list and a general DPA, to be kept current. New sub-processors added include OpenRoute (routing for LLM inference, US), IP-API (location), Chartmogul (product analytics, US) and Zapier (collaboration, Germany).
- **Mon 16 Mar 2026, Compliance:** earlier sub-processor list announcement.
- Contact for questions: support@spoke.com

---

## Part 2 — Front-end look

- Rendered by a third-party trust-centre platform, so it **does not use the Connect design system**: its own header, tabs, cards and typography.
- Content is organised in cards: Resources (downloadable documents), Controls (grouped checklists with "View N more" and "View all" links), Sub-processors (list with category and country), and an Updates timeline with "Read more".
- Includes skip-to-content links and "Opens in new tab" labels for accessibility.
- The page loads slowly: it was blank for a few seconds before content appeared.
