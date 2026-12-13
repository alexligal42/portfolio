'use client'

// The admin panel (Sanity Studio). It lives at /studio on your site.
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import { projectId, dataset, apiVersion } from './sanity/env'
import settings from './sanity/schemas/settings'
import project from './sanity/schemas/project'
import post from './sanity/schemas/post'

export default defineConfig({
  name: 'portfolio',
  title: 'Portfolio admin',
  basePath: '/studio',
  projectId: projectId || 'missing',
  dataset,
  schema: {
    types: [settings, project, post],
    // Only one "Site settings" document is allowed.
    templates: (templates) => templates.filter((t) => t.schemaType !== 'settings'),
  },
  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('Site settings').id('settings')
              .child(S.document().schemaType('settings').documentId('settings')),
            S.divider(),
            orderableDocumentListDeskItem({ type: 'project', title: 'Projects (drag to reorder)', S, context }),
            S.documentTypeListItem('post').title('Journal'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
