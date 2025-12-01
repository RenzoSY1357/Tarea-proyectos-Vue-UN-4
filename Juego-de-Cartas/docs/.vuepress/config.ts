import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  lang: 'es-ES',
  title: 'Juego de Cartas',
  description: 'Documentación del Juego de Cartas con estructura de datos Pila',
  
  theme: defaultTheme({
    navbar: [
      {
        text: 'Inicio',
        link: '/',
      },
      {
        text: 'Guía',
        link: '/guide/',
      },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guía',
          children: [
            '/guide/README.md',
            '/guide/pila.md',
            '/guide/carta.md',
            '/guide/use-juego.md',
            '/guide/juego-cartas.md',
            '/guide/reglas.md',
          ],
        },
      ],
    },
  }),
})
