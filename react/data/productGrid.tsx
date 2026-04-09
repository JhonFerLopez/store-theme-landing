interface Properties {
  code: string
  size: string
}
interface Item {
  id: String
  name: string
  properties: Properties[]
}
export interface Product {
  id: string
  image: string
  title: string
  buyUrl: string
  items: Item[]
}

export const products: Product[] = [
  {
    id: 'p1',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/ae6485b1-49af-481a-bd8c-a0ce3320c403___006e6e66c2c68662db65eaee2f36f1ae.png',
    title: 'p1',
    buyUrl: '#',
    items: [
      {
        id: 'p1-1',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-2',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-3',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
    ]  
  },
  {
    id: 'p2',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/c484bdee-22f4-4f9b-8a26-e4e7b905d912___2e5547f6035d79569a2f1dc9944d2a99.png',
    title: 'p2',
    buyUrl: '#',
    items: [
      {
        id: 'p1-1',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-2',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-3',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
    ] 
  },
  {
    id: 'p3',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/148bdb54-52b6-4da9-82b1-360a964f4e01___0d09a52905b357530cfaa4eee6177218.png',
    title: 'p3',
    buyUrl: '#',
    items: [
      {
        id: 'p1-1',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-2',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-3',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
    ] 
  },
  {
    id: 'p4',
    image: 'https://qastudiof.vtexassets.com/assets/vtex.file-manager-graphql/images/25afd0c5-9bba-4279-8ae7-acdd10b02bad___bbfea3b994b9a1572323622f1070576d.png',
    title: 'p4',
    buyUrl: '#',
    items: [
      {
        id: 'p1-1',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-2',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
      {
        id: 'p1-3',
        name: 'Leggins pitillo con pretina ancha',
        properties: [
          {
            code: 'S',
            size: 'S'
          },
          {
            code: 'M',
            size: 'M'
          },
          {
            code: 'L',
            size: 'L'
          }
        ]
      },
    ] 
  },
]