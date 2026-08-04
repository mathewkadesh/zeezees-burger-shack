import { Link } from 'react-router-dom'
import { ADDRESS, EMAIL, FHRS_URL, PHONE, PHONE_TEL, SITE_NAME, SOCIALS } from '../../config/site'

export function Footer() {
  return (
    <footer className="border-grease bg-soot border-t">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-base font-black tracking-tight text-bone uppercase">{SITE_NAME}</p>
            <p className="text-ash mt-2 font-body text-sm">
              {ADDRESS.line1}
              <br />
              {ADDRESS.city}, {ADDRESS.county}
              <br />
              {ADDRESS.postcode}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ash">Contact</p>
            <p className="mt-2 font-body text-sm">
              <a href={`tel:${PHONE_TEL}`} className="text-bone hover:text-ember block">
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="text-bone hover:text-ember block">
                {EMAIL}
              </a>
            </p>
            <p className="mt-3 flex gap-4 font-body text-sm">
              <a href={SOCIALS.instagram} target="_blank" rel="noreferrer" className="text-bone hover:text-ember">
                Instagram
              </a>
              <a href={SOCIALS.facebook} target="_blank" rel="noreferrer" className="text-bone hover:text-ember">
                Facebook
              </a>
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ash">Legal</p>
            <p className="mt-2 flex flex-col gap-1 font-body text-sm">
              <Link to="/allergens" className="text-bone hover:text-ember">
                Allergen information
              </Link>
              <Link to="/privacy" className="text-bone hover:text-ember">
                Privacy policy
              </Link>
              <Link to="/terms" className="text-bone hover:text-ember">
                Terms
              </Link>
            </p>
            <a
              href={FHRS_URL}
              target="_blank"
              rel="noreferrer"
              className="text-ash hover:text-bone mt-3 inline-block font-mono text-xs underline underline-offset-4"
            >
              Food hygiene rating
            </a>
          </div>
        </div>

        <div className="border-grease mt-10 border-t pt-6">
          <p className="text-ash max-w-[68ch] font-body text-xs">
            Our kitchen handles all 14 regulated allergens and cannot guarantee against
            cross-contamination. For allergen questions, please call us before ordering — see our{' '}
            <Link to="/allergens" className="text-bone hover:text-ember underline underline-offset-4">
              allergen information
            </Link>{' '}
            page.
          </p>
          <p className="text-ash mt-4 font-mono text-xs">
            VAT number: {'{{CLIENT}}'} &middot; &copy; {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
      </div>
    </footer>
  )
}
