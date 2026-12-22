import type { ClientWork, Service } from '@/types/portfolio'
import ExternalLink from '@/components/ui/ExternalLink'
import styles from './Hire.module.css'

interface ServiceRowProps {
  service: Service
  examples: ClientWork[]
}

export default function ServiceRow({ service, examples }: ServiceRowProps) {
  return (
    <li className={styles.service}>
      <h3>{service.title}</h3>
      <div>
        <p>{service.text}</p>
        {examples.length > 0 && (
          <p className={styles.examples}>
            <span>Built for</span>
            {examples.map((c) => (
              <ExternalLink key={c.slug} href={c.liveUrl}>
                {c.name}
              </ExternalLink>
            ))}
          </p>
        )}
      </div>
    </li>
  )
}
