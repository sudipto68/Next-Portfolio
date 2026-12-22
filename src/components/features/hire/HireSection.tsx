import type { ClientWork, Profile } from '@/types/portfolio'
import SplitHeading from '@/components/ui/SplitHeading'
import ArrowIcon from '@/components/ui/ArrowIcon'
import ServiceRow from './ServiceRow'
import styles from './Hire.module.css'

interface HireSectionProps {
  profile: Profile
  clientWork: ClientWork[]
}

export default function HireSection({ profile, clientWork }: HireSectionProps) {
  const { copy, email, services } = profile
  return (
    <section className="section" id="hire" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className={styles.panel}>
          <div className={styles.top}>
            <div>
              <span className={`chip live ${styles.status}`}>{copy.hireStatus}</span>
              <SplitHeading text={copy.hireHeading} />
            </div>
            <div>
              <p className={`lead ${styles.intro}`}>{copy.hireIntro}</p>
              <a className={`btn btn-lime ${styles.cta}`} href={`mailto:${email}?subject=${encodeURIComponent(copy.hireSubject)}`}>
                {copy.hireButton} <ArrowIcon />
              </a>
            </div>
          </div>
          <ul className={styles.services}>
            {services.map((service) => (
              <ServiceRow
                key={service.title}
                service={service}
                examples={clientWork.filter((c) => service.clientSlugs.includes(c.slug))}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
