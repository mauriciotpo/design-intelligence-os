# Pattern bar: Amazon, eBay and Zillow

Professional buyers are also consumers. They have learned these conventions elsewhere, so reusing them makes our UI feel easy without needing to be taught.

| Stage | Borrow from | The convention | BCA translation |
|---|---|---|---|
| **Find** | Amazon | Faceted filters with counts, applied filters shown as removable chips, sort that people trust, query understanding (typos, synonyms). | Make/model/year/mileage/damage/location facets with counts. Saved filter sets. |
| | Zillow | Map plus list, and **saved searches with alerts**. | Saved searches that alert when matching stock is listed. Location and distance matter for logistics. |
| | eBay | Watchlist, "ending soon", sorting by time left. | Watchlist across sale events, with a time-left sort. |
| **Evaluate** | Zillow | Listing detail leads with a large photo gallery, then a key-facts strip, price context (history and estimate) and nearby comparables. | Gallery first, key facts strip (year, km, fuel, gearbox, damage grade), a price guide or valuation context, and similar vehicles sold. |
| | eBay | Explicit item condition and seller trust signals. | The condition report is front and centre, with damage photos pinned to a vehicle diagram. Show seller or vendor reputation if available. |
| | Amazon | A buy box that holds everything needed to decide: price, delivery estimate, one primary CTA. | A sticky decision panel with price or current bid, total cost, collection estimate and one action. |
| **Commit** | eBay | Current bid, time left, max-bid (proxy) bidding, instant outbid feedback, bid history. | The same, at professional speed: keyboard-friendly and real-time, with clear winning or outbid state. |
| | Uber | Price shown before you commit. | Total cost (hammer + fees + transport + tax) shown before confirming. |
| **Pay** | Amazon | Order summary with an itemised total and saved payment methods. | Itemised invoice preview. Saved payment and billing entities for multi-site dealers. |
| **Collect** | Uber | Live status, ETA and who is coming. | Collection or transport tracker: booked → collected → in transit → delivered, with dates. |
| | Amazon | An order timeline with proactive notifications. | One timeline per vehicle across payment, documents and logistics. |
| **After-sale** | Amazon | Self-serve help and returns in two clicks. | Disputes, documents and V5/registration status available without calling support. |

Rule: borrow the **convention**, not the **visual style**. Everything is rebuilt with SuperCharge components and BCA's voice.

Sources for flows: the Mobbin MCP (if connected) has real screens for Amazon, eBay, Zillow and Uber. Store anything you rely on in [evidence/](evidence/README.md) with a date.
