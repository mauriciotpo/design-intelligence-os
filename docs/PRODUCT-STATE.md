# Current product state (design reference)

This page summarises what the BCA product design source of truth shows today. It comes from a read-only review on 2026-12-05 of the Figma file **DA – VS. Source of truth** (`gtMkrU90f8M09uMAqyWrfV`).

**Authority.** This is a *design reference* view, not a verified As-Is. Under [the policy](../policies/v1.md), As-Is needs the released journey, owner-confirmed business rules and a pinned revision and market. Sign-off labels in Figma record design approval, not release. Treat every statement here as an observation to confirm with the product owner before using it as a rule. The `buyerWeb` entry in [the source registry](../sources/v1.json) stays `reference-only`.

## Where the information lives

| Figma page | Node | Content | Read in this review |
|---|---|---|---|
| 🏁 Q1 – 21-07-2026 | `7196:8201` | Earlier main-flow snapshot | No |
| 🏁 Q2 Roadmap – 14-09-2026 | `11024:4512` | Earlier main-flow snapshot | No |
| 🏁 **Q3 Roadmap – 11-10-2026** | `11855:43283` | Latest end-to-end map: Web and App journeys, flow labels, sign-off labels, gap annotations | Yes: structure, labels and annotations; four screens inspected |
| ↳ **Q3 Tasks Summary** | `13172:249513` | *Features Release Roadmap*, Release Q3 2026, retrieved from the Q3 Plan Deck, last updated 3 Sep 2026 | Yes |
| ↳ Q3 proposals Designs | `11866:117148` | Proposal flow designs | No |
| Whitelabel ↳ Buyer Flow 26-08-2026, ↳ Admin Flow 03-09-2026 | `11424:52668`, `13152:133488` | White-label buyer and admin flows | No |
| Patterns ↳ Web, ↳ APP | `11212:85389`, `11295:48639` | Product UI patterns | No |
| 📁 Components | `9:2164` | Local product components | No |

Each quarter page is a dated snapshot of the whole journey. This matches the quarter-pinned model in [the versioned source of truth](SOURCE-OF-TRUTH.md), but no repository snapshot has been created from it yet.

## Products and surfaces

The roadmap board tags work with these product names. Expand the abbreviations only after the product owner confirms them.

| Product tag | What the designs show |
|---|---|
| **ESP** | The buyer web platform: public pages, login, sales, search, vehicle detail page (VDP), bidding, favourites, account. |
| **App** | The native buyer app: login, sales, lobby, search, bidding, favourites, account settings. |
| **MyBCA** | The buyer's post-sale area inside the web: Dashboard, Bid history, My Vehicles, Delivery & Collection, Claims, Reports. |
| **Vendor Portal** / **Vendor** | Seller-side stock views: My Vehicles, vehicle details, statistics. |
| **Admin – ESP** | Internal administration, starting with buyer management. |
| **CMS** | Content pages: EU homepage, news hub, auction calendar. |
| **Whitelabel** | A white-label platform with its own buyer and admin flows. |

## Journeys on the Q3 map

The Q3 page groups journeys into **Web** (logged out, then logged in) and **App**. Flow labels on the page, in order:

**Web, public and marketing**

- Home → Sales → Buy with Us → Buy in Europe → Sell in Europe. Cross-border buying pitch ("one marketplace, 10+ countries"), country-to-country selection, estimated landed cost, FAQ (who can use BCA, business registration, transport).
- Public sales catalogue and public VDP.
- Home → More → After Sale → Services → Live Online → Centres → Support → Euroshop, with After Sales → Payment and fees, Pick up a car, MyBCA info, Submit a claim, Post-sales, and Services → BCA transport, BCA services.

**Web, logged in**

- Login → Terms and Conditions → Home, including the inactive-account state ("Access unavailable").
- Sales Page → Sales Catalog → Place Bid.
- Sale formats: **Open Auction / xBid** → Bid or Buy → Set Max Bid → VDP; **Fixed Price** → Buy; **Live Online** → Get in lobby; **Sealed Bid** → Place Bid → Modify Bid → Withdraw. Sale end shows a summary ("Won and provisionally won vehicles are available on MyBCA").
- Favourites → Bid Lot.
- Search → Filter Lots → Save Search → History → Sort → VDP, with saved-search notifications ("Notify me when new vehicles become available").
- User Account → Bid history, Account Settings, Change Password, Reports.
- User Account → MyBCA → My Vehicles → Claims.
- User Account → Vendor → My Vehicles → Details.

**App**

- Login → Terms and Conditions; Sales Page → Sales Catalog → Place Bid; Search → Filter Lots → Save Search → History → Sort → VDP; Account Settings.
- Open Auction / xBid → Bid or Buy → Set Max Bid; Fixed Price → Buy; Get in lobby; Sealed Bid → Place Bid → Modify Bid → Withdraw; swipe-to-bid interaction.

Sign-off labels on the page are dated between 5 Mar 2026 and 25 Oct 2026 and all read "Detailed design". The latest, 25 Oct 2026, sits on the logged-in Favourites flow.

## Domain vocabulary seen in the designs

- **Lot card**: make, model and derivative, country flag, registration, lot number, mileage, fuel, transmission, power, registration date, location (BCA centre), cosmetic grade (number) and mechanical grade (letter), sale name, start time, channel (Online, Public), favourite, private note (for example a reference price), countdown, starting or current price with VAT note and secondary currency, price breakdown, bid stepper, Place bid and Buy now.
- **Lot and bid statuses**: Accepting bids, Winning, Below reserve, Reserve not met, Provisionally sold, Provisionally won, Purchased, Awaiting vendor decision, Won, Lost, Pending; sale states not started, live and ended.
- **VDP sections**: gallery with video, key facts, specification, ownership (log book, owners, VAT qualifying, import and export), seller notes, lot location, service history, inspections (BCA Checked, cosmetic and mechanical reports, documents), equipment details.
- **MyBCA My Vehicles**: tabs All vehicles, Purchased, Provisionally won; filters for make, model, fuel, mechanical and cosmetic grade, sale date, sale profile and sale country; VAT scheme; documents and image download.
- **Search filters**: country, make, model, mileage, registration year, fuel type, transmission, vehicle type; Filters, Saved and History tabs.

## Gaps annotated on the Q3 map

The designers marked these as missing from the journey:

- Registration ("MISSING REGISTER PART HERE").
- Admin touch points, and calls and claims touch points.
- Email notifications about sales and lots, favourites (winning and losing), saved searches and claims.
- Email invoices about payments, booking and collections.

Opportunity notes on the map:

- Help buyers calculate the total cost including transport before bidding, for example in the price breakdown or a floating widget over selected lots. A calculator would support cross-border sales.
- Use Favourites and My Vehicles to compare transport costs, bundle vehicles and pay in bulk across countries.
- Add a MyBCA step where the buyer confirms receipt of the vehicle, showing the delivery record and the collection code.
- App parity: Favourites is changing on web, and web is adding notifications and changing account management. The app needs parity on both.

## Q3 2026 release board (as of 3 Sep 2026)

| Stage | Items (product) |
|---|---|
| Completed | New Buyer Experience – Migrate Search Page (ESP); Cosmetic & Mechanical Grade Design Improvements (ESP); New Admin Page – Buyer Management (Admin – ESP); New Buyer Experience – Promotional Banners (ESP); EU Homepage – Final Components (CMS); Statistics Drawer, needs integration with ESP (Vendor) |
| Signing off | New Buyer Experience – Favorites (ESP); Bid History, fast follow (ESP); User Settings, fast follows (ESP). All working in feedback |
| In progress | Personalised Home Page (App); Dashboard MVP (MyBCA) |
| Discovery | Multi-Lot Auctions (ESP); Free Text Search Continuation (ESP); Product Discovery: future versions of the white-label platform (Whitelabel, flagged too broad) |
| Not started | In-App Micro Surveys (App); First User Guidance (App); Weekly Auction Calendar (CMS); News Hub (CMS). Fast follows with enough requirements to kick off |
| Missing requirements | Free Text Search on App; In-App Feature Announcements (App); Download Entire Stock to Excel; Negotiate Provisional Sales; Update Reserve Prices; Card to List View for stock; Vendor Dashboard (Vendor Portal); Transport Calculator integration; New Claim Submission; Claims Video Upload; Upload Documents to Media Server (MyBCA) |
| Descoped | New X-bid Page Enhancements (ESP); MyBCA Native; MyBCA Native Expansion Discovery (App) |
| Off the board | Deeplinks & Campaign Enhancements; Admin side – White label |

Dev handover and Q&A columns were empty. Owners and Azure, Monday and sign-off links are on each card in Figma.

Open notes on the board:

- Multi-lot is an ESP initiative and the app has no equivalent.
- Is "Product Discovery: future versions of the white-label platform" the admin for white label? If so, rename it.
- Buyer Management is not the full solution. Expect gaps in the admin experience.
- The Statistics Drawer was designed a year ago, before the sign-off process, and may need review.
- Admin side – White label was requested for Q3 and started, but is not in the plan deck or not well framed.
- Deeplinks & Campaign Enhancements: "Are we involved on this?"

## Relation to this repository

- The synthetic `collection-request` fixture stands in for the MyBCA **Delivery & Collection** area. The real collection rules, copy and eligibility are not in these designs and still need the product owner.
- The product screens use their own visual language (dark navy header, product lot cards). Their mapping to [SuperCharge](SUPERCHARGE.md) components has not been checked.
- Candidate first real slice for [the source of truth](SOURCE-OF-TRUTH.md): the web Search → VDP → Place Bid journey, which has repeated sign-offs. Promote it to an As-Is snapshot only with release evidence and owner confirmation.

## Refresh this page

With read access through the Figma connector, list pages with `get_metadata`, read the newest quarter page and the tasks summary, and take flow labels, sign-off labels and gap annotations from the text layers. Inspect screens with `get_screenshot`. Update the review date, keep earlier quarters as history, and change this page in a reviewed PR. When a quarter is released and owner-verified, record it as a snapshot under `source-of-truth/` instead of editing this summary.
