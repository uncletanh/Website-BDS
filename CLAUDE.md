# CLAUDE.md

## Project Overview

This project is a premium personal brand website for a high-end real estate consultant.

The website is not a generic property listing platform. It is a personal credibility website designed to build trust, authority, and emotional confidence before presenting selected real estate opportunities.

The core positioning:

> A personal real estate advisor who helps clients make safer, clearer, and more strategic property decisions through market knowledge, transparency, and long-term advisory.

The website must communicate:

* Luxury
* Trust
* Personal credibility
* Professionalism
* Transparency
* Discretion
* Long-term advisory
* Real estate expertise

## Main Language

All visible website copy should be in Vietnamese.

English may be used only for:

* Internal variable names
* Component names
* Technical comments
* Optional luxury property names, if appropriate

## Design Direction

The design should feel like:

* Luxury personal brand
* Premium real estate consultant
* Private property advisor
* High-end portfolio
* Editorial website
* Trust-focused advisory brand

The design must not feel like:

* Generic real estate marketplace
* Property classifieds website
* Cheap broker landing page
* Overly aggressive sales funnel
* Template-heavy real estate site
* Casino-like luxury
* Flashy investment scheme

## Brand Mood

Use this emotional direction:

“Calm confidence, quiet luxury, personal trust, strategic advisory, mature success.”

Avoid loud luxury. The site should feel expensive but restrained.

## Color System

Use this palette consistently:

```css
--color-navy: #0B1F3A;
--color-charcoal: #111111;
--color-ivory: #F7F2EA;
--color-beige: #E8DCC8;
--color-gold: #C8A96A;
--color-gray: #6B7280;
--color-border: #E5E0D6;
--color-white: #FFFFFF;
```

Usage:

* Navy and charcoal for premium dark sections.
* Ivory and beige for soft luxury backgrounds.
* Champagne gold only as accent.
* Gray for secondary body text.
* Do not introduce bright or saturated colors without strong reason.

## Typography

Use a refined typography hierarchy.

Recommended style:

* Headlines: elegant serif or premium display style
* Body: clean sans-serif
* Large section headings
* Generous line-height
* Wide spacing
* Short paragraphs

Avoid:

* Too many font families
* Tiny body text
* Overly playful fonts
* Heavy all-caps everywhere

## Core Sections

The landing page should include these sections:

1. Header / Navigation
2. Hero Section
3. About / Personal Brand Introduction
4. Luxury Stats
5. Work Philosophy
6. Featured Selected Properties
7. Advisory Services
8. Consulting Process
9. Market Insights
10. Why Clients Trust Me
11. Testimonials
12. Contact / Consultation Form
13. Footer

Do not remove these sections unless the user explicitly asks.

## Required Vietnamese Copy

Hero headline:

“Đồng hành cùng bạn trong những quyết định bất động sản quan trọng”

Hero subheadline:

“Tư vấn mua bán, đầu tư và sở hữu bất động sản bằng sự am hiểu thị trường, uy tín cá nhân và chiến lược rõ ràng.”

Primary CTA:

“Đặt lịch tư vấn”

Secondary CTA:

“Xem bất động sản nổi bật”

Trust line:

“Tư vấn cá nhân hóa cho khách hàng mua ở, nhà đầu tư và chủ sở hữu bất động sản.”

About quote:

“Tôi không chỉ giới thiệu bất động sản. Tôi giúp khách hàng hiểu đúng giá trị tài sản, chọn đúng thời điểm, đúng khu vực và đúng chiến lược để ra quyết định an toàn hơn.”

Philosophy heading:

“Uy tín cá nhân là nền tảng của mọi giao dịch”

Featured properties heading:

“Bất động sản được tuyển chọn”

Featured properties description:

“Mỗi bất động sản được lựa chọn dựa trên vị trí, tiềm năng, pháp lý, giá trị sử dụng và khả năng tăng trưởng dài hạn.”

Process heading:

“Quy trình tư vấn rõ ràng, minh bạch”

Insights heading:

“Góc nhìn thị trường”

Trust section heading:

“Vì sao khách hàng tin tưởng tôi?”

Contact heading:

“Hãy bắt đầu bằng một cuộc tư vấn rõ ràng”

Contact description:

“Dù bạn đang muốn mua để ở, đầu tư, bán tài sản hay chỉ cần một góc nhìn khách quan về thị trường, tôi có thể đồng hành cùng bạn.”

Final CTA:

“Gửi yêu cầu tư vấn”

## Content Tone Rules

Use professional, calm, trustworthy Vietnamese.

Good wording:

* “tư vấn cá nhân hóa”
* “minh bạch thông tin”
* “phân tích thị trường”
* “đồng hành dài hạn”
* “giá trị tài sản”
* “chiến lược rõ ràng”
* “ra quyết định an toàn hơn”
* “đúng nhu cầu, đúng thời điểm”
* “bảo mật thông tin khách hàng”

Avoid aggressive sales wording:

* “chốt ngay”
* “siêu lợi nhuận”
* “cam kết lời”
* “mua là thắng”
* “cơ hội cuối cùng”
* “hot nhất thị trường”
* “đầu tư không rủi ro”
* “săn hàng siêu rẻ”

## UX Priorities

The user must understand within 5 seconds:

* Who this person is
* What they do
* Why they are trustworthy
* How they can help with buying, selling, or investing in real estate
* How to contact them

Primary user journey:

1. Arrive at hero
2. Feel trust and premium positioning
3. Learn about the advisor
4. See philosophy and credibility
5. Browse selected properties
6. Understand services and process
7. Read market insights and testimonials
8. Submit consultation request

## Component Guidelines

Prefer clear, reusable components:

* Header
* HeroSection
* AboutSection
* StatsSection
* PhilosophySection
* FeaturedPropertiesSection
* PropertyCard
* ServicesSection
* ServiceCard
* ProcessSection
* InsightSection
* TrustSection
* TestimonialsSection
* TestimonialCard
* ContactSection
* Footer
* SectionHeading
* CTAButton

Keep components focused and readable.

## Data Structure Guidelines

If possible, store repeated content in arrays or objects:

* `stats`
* `properties`
* `services`
* `processSteps`
* `insights`
* `trustPoints`
* `testimonials`
* `contactInfo`

This makes the site easier to customize for the client later.

## Layout Guidelines

Desktop:

* Use strong hero layout.
* Use generous section padding.
* Use grid-based layout.
* Keep property cards premium and spacious.
* Use editorial-style sections.

Tablet:

* Preserve visual hierarchy.
* Reduce columns when needed.

Mobile:

* Single-column layout.
* Large readable text.
* Comfortable tap targets.
* Contact form easy to complete.
* Timeline should become vertical.
* Header should collapse cleanly if needed.

## Image Guidelines

Use high-quality real estate imagery or elegant placeholders.

Suitable imagery:

* Luxury villa
* Penthouse
* Modern mansion
* Skyline
* Interior design
* Professional portrait
* Calm architectural details

Avoid:

* Crowded property collage
* Low-quality stock
* Overly flashy luxury
* Casino-like gold visuals
* Cartoon icons
* Excessive gradients

## Property Card Rules

Property cards should feel like curated assets, not classified listings.

Each property card should include:

* Large image
* Property name
* Location
* Price
* Area
* Bedrooms / bathrooms
* Short refined description
* CTA: “Xem chi tiết”

Do not overload cards with too many badges or technical details.

Avoid cheap labels:

* “HOT”
* “SIÊU RẺ”
* “CHỐT NGAY”
* “BÁN GẤP”

Use refined labels instead:

* “Tuyển chọn”
* “Vị trí trung tâm”
* “Tiềm năng dài hạn”
* “Phù hợp để ở”
* “Riêng tư”

## Form Fields

The consultation form should include:

* Họ và tên
* Số điện thoại
* Email
* Nhu cầu
* Khu vực quan tâm
* Ngân sách dự kiến
* Lời nhắn

Need options:

* Mua
* Bán
* Đầu tư
* Cần tư vấn

## Accessibility

Maintain:

* Good contrast
* Clear focus states
* Semantic HTML
* Button labels that make sense
* Alt text for images
* Readable font sizes
* Mobile-friendly spacing

## Performance

Avoid unnecessary heavy dependencies.
Do not add large animation libraries unless already used.
Use optimized images or placeholders.
Keep layout smooth and clean.

## Development Rules

Before making changes:

1. Inspect existing project structure.
2. Identify framework and styling system.
3. Reuse existing conventions if present.
4. Do not rewrite unrelated files.
5. Do not change package manager unless necessary.

After making changes:

1. Run lint/build if commands exist.
2. Fix obvious responsive issues.
3. Summarize changed files.
4. Mention where the client can update content.

## Consistency Reminder

Every design and copy decision must support this idea:

> This website sells personal trust, advisory expertise, and premium credibility first. Real estate listings are secondary proof of expertise, not the main identity of the brand.
