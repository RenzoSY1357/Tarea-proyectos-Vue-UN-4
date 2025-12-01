import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Gestor de Horarios de Aulas',
  description: 'Documentación del sistema de gestión de horarios para aulas',
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Guía', link: '/guide/' }
    ],
    sidebar: [
      {
        text: 'Introducción',
        items: [
          { text: '¿Qué es?', link: '/guide/' },
          { text: 'Instalación', link: '/guide/installation' }
        ]
      },
      {
        text: 'Componentes',
        items: [
          { text: 'GestorHorarios', link: '/guide/gestor-horarios' },
          { text: 'HorarioModal', link: '/guide/horario-modal' }
        ]
      },
      {
        text: 'Estructura de Datos',
        items: [
          { text: 'Tipos e Interfaces', link: '/guide/types' },
          { text: 'Composable useHorario', link: '/guide/use-horario' }
        ]
      }
    ]
  }
})
