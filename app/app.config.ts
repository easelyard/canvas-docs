export default defineAppConfig({
  ui: {
    colors: {
      primary: 'amber',
      neutral: 'zinc'
    },
    alert: {
      slots: {
        root: 'canvas-alert my-5',
        icon: 'shrink-0 size-5 mt-0.5',
        wrapper: 'gap-1.5'
      },
      defaultVariants: {
        variant: 'subtle'
      }
    },
    footer: {
      slots: {
        root: 'border-t border-default',
        left: 'text-sm text-muted'
      }
    }
  },
  seo: {
    siteName: 'Canvas'
  },
  header: {
    title: 'Canvas',
    search: true,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/easelyard/canvas',
      'target': '_blank',
      'aria-label': 'Canvas on GitHub'
    }]
  },
  footer: {
    credits: 'Apache-2.0',
    links: [{
      'icon': 'i-lucide-globe',
      'to': 'https://easelyard.com',
      'target': '_blank',
      'aria-label': 'Easelyard'
    }, {
      'icon': 'i-simple-icons-npm',
      'to': 'https://www.npmjs.com/package/@easelyard/canvas',
      'target': '_blank',
      'aria-label': '@easelyard/canvas on npm'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/easelyard/canvas',
      'target': '_blank',
      'aria-label': 'Canvas on GitHub'
    }]
  },
  toc: {
    bottom: {
      edit: 'https://github.com/easelyard/canvas-docs/edit/main/content',
      links: [{
        icon: 'i-simple-icons-github',
        label: 'easelyard/canvas',
        to: 'https://github.com/easelyard/canvas',
        target: '_blank'
      }, {
        icon: 'i-lucide-package',
        label: '@easelyard/canvas',
        to: 'https://www.npmjs.com/package/@easelyard/canvas',
        target: '_blank'
      }]
    }
  }
})
