# 3. Site map diagram

Render with any Mermaid viewer (GitHub, VS Code, Obsidian).

## Structure

```mermaid
flowchart TD
  H[Home /]
  HM{{Header menu on every page}}
  FM{{Footer on every page}}
  H --- HM
  H --- FM
  HM --> ABOUT[About Us]
  HM --> CONTACT[Contact Us]
  HM --> CAREERS[Careers]
  HM --> SERV[Services hub]
  HM --> PRIM[Primary Services]
  HM --> NEED[For Your Need]
  HM --> IND[For Your Industry]
  SERV --> S1[Rush Delivery]
  SERV --> S2[Same Day]
  SERV --> S3[Next Day]
  SERV --> S4[Dedicated Courier]
  SERV --> S5[Package Sortation]
  SERV --> S6[Final Mile]
  SERV --> S7[Home Delivery]
  SERV --> S8[E-commerce Delivery]
  SERV --> S9[Mid Mile]
  SERV --> S10[White Glove]
  SERV --> S11[Warehousing and Distribution]
  CAREERS --> OPP[Current Opportunities]
  FM --> BLOG[Blog]
  FM --> CR[Corporate Responsibility]
  FM --> FAQ[FAQs]
  FM --> PP[Privacy Policy]
  FM --> TC[Terms]
  FM --> DS[Data and Security]
  FM --> AODA[AODA Accessibility Plan]
  BLOG --> POSTS[62 blog posts]
  POSTS --> CATS[Categories and Authors]
  H --> POSTS
  ABOUT -.404.-> TRACK[track-your-order]
  SERV -.404.-> MM[mid-mile-delivery-solutions]
  S2 -.404.-> FL[flower-delivery-services-toronto]
  S8 -.404.-> FL
```

## Orphans (in sitemap but not linked from menus)

```mermaid
flowchart LR
  O1[flower-delivery-toronto]
  O2[christmas-tree-delivery-toronto]
  O3[request-a-freight]
  O4[trank-you]
  O5[cart / checkout / my-account and -2 copies]
  O6[testing]
  O7[test-dedicated-courier-service]
  O8[left-sidebar]
```
