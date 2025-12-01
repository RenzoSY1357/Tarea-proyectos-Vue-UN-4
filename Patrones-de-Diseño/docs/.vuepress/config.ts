import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  lang: 'es-ES',
  title: 'Patrón Singleton',
  description: 'Documentación del Gestor de Configuración Global',
  bundler: viteBundler(),
  theme: defaultTheme({
    navbar: [
      { text: 'Inicio', link: '/' },
      { text: 'Guía', link: '/guide/' },
      { text: 'API', link: '/guide/app-config' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guía',
          children: [
            '/guide/README.md',
            '/guide/singleton-pattern.md',
            '/guide/app-config.md',
            '/guide/components.md',
            '/guide/testing.md',
          ],
        },
      ],
    },
  }),
})
