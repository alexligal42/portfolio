import { defineArrayMember, defineField, defineType } from 'sanity'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'

const imageWithAlt = (name, title) => ({
  name, title, type: 'image', options: { hotspot: true },
  fields: [{ name: 'alt', title: 'Alt text (describe the image)', type: 'string' }],
})

// A portfolio project. Drag projects up and down in the admin to change their order.
export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'project' }),
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Web address', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'discipline', type: 'string', description: 'e.g. Brand identity, Interface, Packaging' }),
    defineField({ name: 'year', type: 'string' }),
    defineField({ name: 'client', type: 'string' }),
    defineField({ name: 'role', title: 'Your role', type: 'string' }),
    defineField({ name: 'featured', title: 'Show on home page', type: 'boolean', initialValue: true }),
    defineField({ ...imageWithAlt('cover', 'Cover image'), validation: (r) => r.required() }),
    defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 4 }),
    defineField({
      name: 'gallery',
      title: 'Case study blocks',
      description: 'Build the project page from big images, image pairs and text.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'fullImage', title: 'Full-width image', type: 'object',
          fields: [imageWithAlt('image', 'Image'), { name: 'caption', type: 'string' }],
          preview: { select: { media: 'image', title: 'caption' }, prepare: (s) => ({ ...s, title: s.title || 'Full-width image' }) },
        }),
        defineArrayMember({
          name: 'imagePair', title: 'Two images side by side', type: 'object',
          fields: [imageWithAlt('left', 'Left image'), imageWithAlt('right', 'Right image')],
          preview: { select: { media: 'left' }, prepare: (s) => ({ ...s, title: 'Two images' }) },
        }),
        defineArrayMember({
          name: 'textBlock', title: 'Text', type: 'object',
          fields: [{ name: 'heading', type: 'string' }, { name: 'body', type: 'text', rows: 5 }],
          preview: { select: { title: 'heading', subtitle: 'body' } },
        }),
        defineArrayMember({
          name: 'videoBlock', title: 'Video (file)', type: 'object',
          fields: [{ name: 'video', type: 'file', options: { accept: 'video/*' } }, { name: 'caption', type: 'string' }],
          preview: { select: { title: 'caption' }, prepare: (s) => ({ title: s.title || 'Video' }) },
        }),
      ],
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'discipline', media: 'cover' } },
})
