# Dynamic CMS Plan — Beed District Bar Association

**Goal:** Public website वर दिसणारा **content** admin sidebar मधून upload/edit होऊन **database** मध्ये save व्हावा.  
**Keep as-is:** Header + Footer **UI / layout / nav structure** — redesign करू नये. फक्त जिथे text/data demo आहे तिथे नंतर DB value plug-in करता येईल.

---

## Rule (प्रत्येक step साठी same)

```
Admin form (upload/edit)
  → Server Action
  → Service (Prisma)
  → PostgreSQL
  → Public page / home section (service read)
```

- Header / Footer components touch करू नये (layout, links, styles).
- `src/data/*.ts` static demo काढून service → DB करायचे.
- Publish झालेलंच public वर दाखवायचे (`isPublished`).
- Create नंतर **Edit + Delete + Unpublish** पूर्ण CRUD.

---

## Admin sidebar ↔ Public UI map

| Admin sidebar | Public UI जिथे दिसतो | आता source | Target |
|---------------|----------------------|------------|--------|
| Applications | Members login + directory | Prisma | Done |
| Events | Home + `/events` | Prisma | Done (full CRUD) |
| Notices | Home + `/notices` | Prisma | Done (full CRUD) |
| Gallery | Home + `/gallery` | Prisma | Done (full CRUD) |
| Blog | `/blog` | Prisma | Done (full CRUD) |
| Accounts | Staff only | Prisma | Done |
| Members | `/members` | Prisma | Done |
| Office bearers | Home + About | Prisma | Done |
| Achievements | Home | Prisma | Done |
| About | `/about` + register | Prisma | Done |
| Settings | Header/footer/hero **data** | Prisma | Done |
| Messages | Contact form inbox | Prisma | Done |

---

## Status (implemented)

| Phase | Status |
|-------|--------|
| 1 CRUD Events/Notices/Gallery/Blog | Done |
| 2 Members directory from Prisma | Done |
| 3 Office Bearers admin | Done |
| 4 Achievements admin | Done |
| 5 About blocks admin | Done |
| 6 Site settings (hero/footer data) | Done |
| 7 Contact inbox | Done |
| 8 Mr/Hi form fields | Optional leftover |

**Admin routes:**  
`/admin`, applications, events, notices, gallery, blog, members, office-bearers, achievements, about, messages, settings, accounts

**How to use:** Staff login → sidebar मधून content create/edit/publish → public site DB मधून दाखवते. Header/Footer layout same; Settings मधून phone/address/hero बदलता येते.

### Audit fixes (2026-11-30)
- [x] About facilities section rendered with images
- [x] Bearer accent crash fixed; photo mapped to public cards
- [x] Achievement image mapped admin → DB → home cards
- [x] Hero uses SiteSettings name/tagline/heroImage
- [x] Footer demo banners / (demo) phone labels removed
- [x] Gallery category editable; messages Read/Unread labels
- [x] Admin Cancel edit + form `key` remount; action buttons polished
- [x] Seed bumps upcoming events when all dates are past
- [x] AdminShell ESLint `setState-in-effect` fixed
- [x] Members page “demo data” copy removed

### Optional leftover
- Admin forms मध्ये Marathi/Hindi fields (DB columns आहेत)
- Settings मध्ये hero image file upload (आत्ता path text)

### Verify locally
```bash
npx tsc --noEmit
npx eslint "src/**/*.{ts,tsx}"
npx next build
```
All three should pass.
