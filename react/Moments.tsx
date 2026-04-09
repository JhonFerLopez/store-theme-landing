import * as React from 'react'
import styles from './Moments.module.css'

interface Moment {
  id: string
  image: string
  title: string
  description: string
  date: string // formato ISO: 'YYYY-MM-DD'
  url: string
}

const moments: Moment[] = [
  {
    id: 'm1',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/77397a4c-a684-4e9f-8f7b-e9d5d9401ee3___5160b2d4073496579f8fc35f885510f1.png',
    title: 'Title Moment 1',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.',
    date: '2024-03-15',
    url: '#',
  },
  {
    id: 'm2',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/198a5513-cbff-4714-abc2-4e151c11320e___1ea22214bb12838a21e7a6226cea891f.png',
    title: 'Title Moment 2',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.',
    date: '2024-03-15',
    url: '#',
  },
  {
    id: 'm3',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/ba83047e-aed4-44b7-bdc8-8823ee5462a5___460116cff52468eb070a44c1112cccea.jpg',
    title: 'title Moment 3',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.',
    date: '2027-12-01',
    url: '#',
  },
  {
    id: 'm4',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/62142de0-fd80-4e9a-b9cf-4a5bae52d948___57493df8e2f30caace81b52b067d4f20.png',
    title: 'title Moment 4',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.',
    date: '2027-12-01',
    url: '#',
  },
]

const isPast = (dateStr: string): boolean => {
  return new Date(dateStr) < new Date()
}

const formatDate = (dateStr: string): string => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })
}

const MomentCard = ({ moment }: { moment: Moment }) => {
  const past = isPast(moment.date)

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={moment.image} alt={moment.title} className={styles.image} />
        {past && (
          <div className={styles.overlay}>
            <a href={moment.url} className={styles.showMore}>
              Show More
            </a>
          </div>
        )}
        {!past && (
          <div className={styles.notice}>
            <span>{formatDate(moment.date)}</span>
          </div>
        )}
      </div>
      <div className={styles.info}>
        <h3 className={styles.cardTitle}>{moment.title}</h3>
        <p className={styles.description}>{moment.description}</p>
      </div>
    </div>
  )
}

const Moments = () => (
  <section className={styles.root}>
    <h2 className={styles.sectionTitle}>Momentos</h2>
    <div className={styles.grid}>
      {moments.map(moment => (
        <MomentCard key={moment.id} moment={moment} />
      ))}
    </div>
  </section>
)

Moments.schema = {
  title: 'Moments',
  description: 'Grilla de momentos con imagen, título, descripción y fecha',
  type: 'object',
  properties: {},
}

export default Moments
