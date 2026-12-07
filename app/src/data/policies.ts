export interface Section { id: string; title: string; body?: string[]; bullets?: string[]; subs?: { title: string; body: string }[] }
export interface PolicyDoc { slug: string; path: string; title: string; meta: string; intro: string; note?: string; sections: Section[] }
const s = (title: string, body: string[], bullets?: string[]): Section => ({ id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''), title, body, bullets })

export const dataSecurity: PolicyDoc = {
  slug: 'data-security', path: '/data-security/', title: 'Data and Security', meta: 'onpace data and security policy: hosting, backup, access management, encryption, incident response and compliance.',
  intro: 'This policy explains how onpace protects the data entrusted to us by customers, partners and employees.',
  sections: [
    s('Purpose', ['To define how onpace safeguards the confidentiality, integrity and availability of customer and company data.']),
    s('Scope', ['This policy applies to all employees, contractors, systems and third parties that handle onpace data, including our transport management and customer portals.']),
    s('Hosting and Storage', ['Production systems are hosted with reputable cloud providers in Canadian data centres. Data is segregated by customer and stored with industry-standard protections.']),
    s('Backup and Monitoring', ['Systems are backed up on a regular schedule and monitored continuously for availability, performance and suspicious activity.']),
    s('Failover and Disaster Recovery', ['We maintain failover arrangements and a documented disaster recovery plan that is tested periodically to meet defined recovery time and recovery point objectives.']),
    s('Access Management', ['Access is granted on a least-privilege, need-to-know basis, reviewed regularly and removed promptly when roles change.']),
    s('Secure Software Development', ['Our development lifecycle includes code review, dependency scanning and testing before changes are released to production.']),
    s('Encryption', ['Data is encrypted in transit using TLS and at rest using strong, industry-accepted algorithms.']),
    s('Authentication and Access Controls', ['Multi-factor authentication is used for administrative access, and customer portal sessions use secure, expiring credentials.']),
    s('Employee Training', ['All staff complete security and privacy awareness training on hire and annually thereafter.']),
    s('Third-Party Sharing', ['Data is shared only with vetted partners that need it to deliver our services, under contractual confidentiality and security obligations.']),
    s('Retention and Deletion', ['Data is retained only as long as needed for service delivery, legal and audit requirements, and then securely deleted.']),
    s('Incident Response and Breach Notification', ['We maintain an incident response plan. If a breach affects personal information, we will notify affected parties and regulators as required by law.']),
    s('Compliance and Review', ['This policy is reviewed at least annually and updated to reflect legal, technological and operational changes.']),
    s('Contact', ['Questions about this policy can be sent to the onpace team at info@onpace.com or +1-905-813-2188.']),
  ],
}

const cs = (t: string, b: string) => ({ title: t, body: b })
export const aoda: PolicyDoc = {
  slug: 'aoda', path: '/multi-year-accessibility-plan-policy/', title: 'AODA Multi-year Accessibility Plan & Policy', meta: 'onpace multi-year accessibility plan and policy under the Accessibility for Ontarians with Disabilities Act (AODA).',
  intro: 'onpace is committed to providing accessible services and workplaces in line with the Accessibility for Ontarians with Disabilities Act, 2005 (AODA).',
  sections: [
    s('Statement of Commitment', ['onpace is committed to treating all people in a way that allows them to maintain their dignity and independence. We believe in integration and equal opportunity, and we will meet the needs of people with disabilities in a timely manner.']),
    s('Definitions', ['Terms used in this plan follow the AODA and its Integrated Accessibility Standards Regulation (IASR).'], ['Disability: as defined in the Ontario Human Rights Code and the AODA', 'Assistive device: a tool, technology or other mechanism that enables a person to do everyday tasks', 'Service animal: an animal that is readily identifiable or supported by documentation as needed for disability reasons', 'Support person: a person who accompanies a person with a disability to help with communication, mobility, personal care or access to goods and services']),
    { id: 'meeting-the-requirements', title: 'Meeting the Requirements', body: ['We meet the AODA requirements through the following measures.'], subs: [cs('Training', 'All employees, volunteers and anyone who develops our policies receive accessibility training appropriate to their duties.'), cs('Best Practices', 'We review our practices regularly and adopt recognized accessibility best practices.'), cs('Procurement', 'Where practicable, we consider accessibility when procuring or acquiring goods, services or facilities.')] },
    { id: 'customer-service-policy', title: 'Customer Service Policy', subs: [
      cs('Providing services to people with disabilities', 'We will provide goods and services in a manner that respects the dignity and independence of people with disabilities.'),
      cs('Communication', 'We communicate with people with disabilities in ways that take their disability into account.'),
      cs('Telephone services', 'We train staff to communicate clearly and offer alternatives such as email or in-person service on request.'),
      cs('Assistive devices', 'People may use their own assistive devices to access our goods and services.'),
      cs('Service animals', 'Service animals are welcome in the areas of our premises that are open to the public.'),
      cs('Support persons', 'A person with a disability may be accompanied by a support person in all areas open to the public.'),
      cs('Notice of temporary disruption', 'We will give notice of any planned or unexpected disruption to services used by people with disabilities, including the reason, expected duration and alternatives.'),
      cs('Training for staff', 'Staff and anyone dealing with the public on our behalf are trained on this policy and on serving people with disabilities.'),
      cs('Feedback process', 'Feedback can be provided by phone, email or the Contact Us page. We will respond within a reasonable timeframe and take action where appropriate.'),
    ] },
    { id: 'employment-policy', title: 'Employment Policy', subs: [
      cs('Recruitment', 'We notify employees and the public about the availability of accommodation in recruitment processes.'),
      cs('Accessible formats and communication supports', 'We provide, on request, workplace information in accessible formats.'),
      cs('Workplace emergency response information', 'Individualized emergency response information is provided to employees with disabilities where needed.'),
      cs('Documented individual accommodation plans', 'We develop written individual accommodation plans on request.'),
      cs('Return to work', 'We maintain a return-to-work process for employees absent due to a disability.'),
      cs('Performance management', 'Accessibility needs and accommodation plans are considered in performance management.'),
      cs('Job-description review', 'Job descriptions are reviewed so that accessibility needs are considered in career development and redeployment.'),
      cs('Accommodation request', 'Employees may request accommodation from HR at 289-814-4900.'),
    ] },
    { id: 'information-and-communications-policy', title: 'Information & Communications Policy', subs: [
      cs('Alternate formats', 'On request we provide information in accessible formats or with communication supports in a timely manner.'),
      cs('Websites', 'Our website is being developed to conform to WCAG 2.0 Level AA, and this prototype targets WCAG AA.'),
      cs('Feedback', 'We make our feedback processes accessible by providing or arranging accessible formats and communication supports on request.'),
    ] },
  ],
}

export const privacy: PolicyDoc = {
  slug: 'privacy', path: '/privacy-policy/', title: 'Privacy Policy', meta: 'How onpace collects, uses and protects personal information.',
  note: 'Prototype note: the live Privacy Policy was not part of the crawled sitemap. This text is placeholder copy to be replaced with the approved policy.',
  intro: 'onpace respects your privacy. This policy explains what we collect and how we use it.',
  sections: [
    s('Information we collect', ['We collect information you give us (name, email, phone, organization, shipment details) and limited technical data such as IP address and pages visited.']),
    s('How we use information', ['To respond to requests, provide quotes and deliveries, improve our services and meet legal obligations.']),
    s('Sharing', ['We share information only with service providers and partners needed to deliver our services, or where required by law.']),
    s('Cookies', ['We use cookies for essential site functions and, with consent, analytics. You can change your choice at any time by clearing site data.']),
    s('Your rights', ['You may request access to or correction of your personal information by contacting us.']),
    s('Contact', ['onpace, 2770 Plymouth Drive, Oakville, ON L6H 6Y4 · +1-905-813-2188.']),
  ],
}
export const terms: PolicyDoc = {
  slug: 'terms', path: '/terms-condition/', title: 'Terms & Condition', meta: 'Terms and conditions for using the onpace website and services.',
  note: 'Prototype note: the live Terms & Condition page was not part of the crawled sitemap. This is placeholder copy to be replaced with the approved terms.',
  intro: 'By using this website and our services you agree to the following terms.',
  sections: [
    s('Use of the website', ['The content of this site is provided for general information about onpace services.']),
    s('Quotes and services', ['Quotes are estimates and subject to confirmation of shipment details. Service terms are governed by your service agreement.']),
    s('Liability', ['Liability for loss or damage is limited as set out in your service agreement or the applicable waybill terms.']),
    s('Intellectual property', ['All content, logos and trademarks on this site belong to onpace or its licensors.']),
    s('Governing law', ['These terms are governed by the laws of Ontario and the federal laws of Canada.']),
  ],
}
