import * as React from 'react'
import styles from './SessionPhotos.module.css'

const photos = [
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/03c009fe-3f02-45ab-8855-1dd8e8e26a41___32cf167fad22908ab5e11a1aab791351.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/02c59d78-24fa-4adf-89aa-79e76b1ded07___2c14b19a1d532b0008d9609e2f1fe428.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/d97b4f6a-ef15-424f-827d-088939be5cce___e47ebbbf21e1ba29d7e49a3ec92c197f.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/5e2153cc-7fa5-42a6-a17a-75649ade4691___cb96f671897d75a806a33b760cf94130.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/16c1a478-7d5a-47b8-af5a-95df861d8503___160738a1624a0a31f86f47da7bc7b629.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/4dc74372-9677-4108-a110-fd5a7bf3d031___a71e9529ea1d49a92abf5a9c7e39f8ae.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/02725c95-94e8-46ab-9a26-3729d6a8a4f8___a59daa12a0086fd6dfec06a20a5cea4d.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/2f660fc5-0bfd-4233-a950-9cbccbd8f3dc___afdcfb6566170328f1119faeaaf72873.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/a53fb806-7d2d-4eec-9374-e765f60da67a___839adb438ad78345ab8fb25f0421dc09.png',
  'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/52306f51-d9c3-47f9-8452-38f6701d7306___5e7e42d1b382e3ca522131cd577d14e1.png',
]

const SessionPhotos = () => (
  <section className={styles.root}>
    <h2 className={styles.sectionTitle}>Session Photos</h2>
    <div className={styles.grid}>
      {photos.map((src, i) => (
        <div key={i} className={styles.cell}>
          <img src={src} alt={`Session photo ${i + 1}`} className={styles.image} />
        </div>
      ))}
    </div>
  </section>
)

SessionPhotos.schema = {
  title: 'Session Photos',
  description: 'Galería de fotos 5×2 en desktop, 4×4 en mobile',
  type: 'object',
  properties: {},
}

export default SessionPhotos
