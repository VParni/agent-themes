import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { listings, type Listing } from '@/data/agent'

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function formatSummary(listing: Listing) {
  return `${listing.beds} bed · ${listing.baths} bath · ${listing.squareFeet.toLocaleString('en-US')} sq ft`
}

const cardFocusRing =
  'focus-visible:outline focus-visible:outline-[length:var(--border-width)] focus-visible:outline-[var(--accent)] focus-visible:outline-offset-[var(--space-1)]'

/**
 * --image-inset pads the box a contained image sits in (0 for themes
 * that use cover, so nothing changes for them). object-position is set
 * explicitly rather than relying on its default, since centering was
 * the whole point of this component existing.
 */
function ListingImage({ listing, className = '' }: { listing: Listing; className?: string }) {
  return (
    <div
      className={`flex aspect-[var(--image-ratio)] w-full items-center justify-center overflow-hidden p-[var(--image-inset)] ${className}`}
    >
      <img
        src={listing.imageUrl}
        alt={`Exterior of the home at ${listing.address}`}
        className="h-full w-full [filter:var(--image-filter)] [object-fit:var(--image-fit)] [object-position:center]"
      />
    </div>
  )
}

function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Dialog>
      <DialogTrigger
        className={`flex w-full flex-col overflow-hidden rounded-[var(--radius)] border-[length:var(--surface-border-width)] border-[color:var(--border)] bg-[var(--card-background)] text-left [box-shadow:0_var(--space-1)_var(--space-1)_color-mix(in_oklab,var(--foreground)_12%,transparent)] ${cardFocusRing}`}
      >
        <ListingImage listing={listing} />
        <div className="flex flex-col gap-[var(--space-1)] p-[var(--space-2)]">
          <h3 className="font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-1)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--foreground)]">
            {listing.address}
          </h3>
          <p className="font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)] text-[var(--foreground)]">
            {priceFormatter.format(listing.price)}
          </p>
          <p className="font-[family-name:var(--font-body)] text-[length:var(--step--1)] leading-[var(--leading-normal)] text-[var(--muted-foreground)]">
            {formatSummary(listing)}
          </p>
        </div>
      </DialogTrigger>

      <DialogContent className="max-w-[calc(100%-var(--gutter-mobile)*2)] gap-[var(--space-4)] rounded-[var(--radius)] border-[length:var(--surface-border-width)] border-[color:var(--border)] bg-[var(--background)] p-[var(--space-4)] text-[length:var(--step-0)] text-[var(--foreground)] ring-0 ring-[var(--border)] sm:max-w-[var(--measure)]">
        <ListingImage listing={listing} className="rounded-[var(--radius)]" />
        <div className="flex flex-col gap-[var(--space-2)]">
          <DialogTitle className="font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-2)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--foreground)]">
            {listing.address}
          </DialogTitle>
          <p className="font-[family-name:var(--font-body)] text-[length:var(--step-1)] leading-[var(--leading-normal)] text-[var(--foreground)]">
            {priceFormatter.format(listing.price)}
          </p>
          <p className="font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)] text-[var(--muted-foreground)]">
            {formatSummary(listing)}
          </p>
          <p className="max-w-[var(--measure)] font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)] text-[var(--foreground)]">
            {listing.description}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function Listings() {
  return (
    <section
      id="listings"
      aria-labelledby="listings-heading"
      className="bg-[var(--background)] px-[var(--gutter-mobile)] py-[var(--section-y)] text-[var(--foreground)] sm:px-[var(--gutter)]"
    >
      <SectionEyebrow label="Listings" />
      <h2
        id="listings-heading"
        className="mt-[var(--space-2)] font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-3)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--foreground)]"
      >
        Listings
      </h2>
      <div className="mt-[var(--space-6)] grid grid-cols-1 gap-[var(--space-6)] sm:grid-cols-2 lg:grid-cols-4">
        {listings.map((listing) => (
          <ListingCard key={listing.address} listing={listing} />
        ))}
      </div>
    </section>
  )
}
