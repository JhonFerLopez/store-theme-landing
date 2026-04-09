import * as React from 'react'
const { useState } = React
import styles from './ProductGrid.module.css'
import { products, Product } from './data/productGrid'

const ItemProduct = ({ product }: { product: Product }) => {
  const [selectedItem, setSelectedItem] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  const currentItem = product.items[selectedItem] ?? product.items[0]
  const currentSizes = currentItem?.properties ?? []

  return (
    <div className={styles.panel}>
      <div className={styles.panel_content}>
        <span className={styles.panelTitle}>Selecciona tu talla</span>
        <p className={styles.productName}>{currentItem?.name}</p>

        {/* Tallas del item seleccionado */}
        <div className={styles.sizes}>
          {currentSizes.map(prop => (
            <button
              key={prop.code}
              className={`${styles.sizeBtn} ${selectedSize === prop.code ? styles.sizeBtnActive : ''}`}
              onClick={() => setSelectedSize(prop.code)}
            >
              {prop.size}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.panel_cart}>
        <a className={styles.cartButton} href={product.buyUrl}>
          añadir
        </a>
      </div>

    </div>
  )
}

const ProductGrid = () => (
  <section className={styles.root}>
    <h2 className={styles.title}>New Arrivals</h2>
    <div className={styles.grid}>
      {products.map(product => (
        <div key={product.id} className={styles.card}>
          <div className={styles.imageWrapper}>
            <img src={product.image} alt={product.title} className={styles.image} />
            <ItemProduct product={product} />
          </div>
          <div className={styles.footer}>
            <a href={product.buyUrl} className={styles.buyButton}>
              Comprar
            </a>
          </div>
        </div>
      ))}
    </div>
  </section>
)

ProductGrid.schema = {
  title: 'Product Grid',
  description: 'Grilla de 4 productos con imagen y botón de compra',
  type: 'object',
  properties: {},
}

export default ProductGrid