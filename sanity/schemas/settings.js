import { defineField, defineType } from 'sanity'

// One document that holds everything site-wide: your name, intro, about text, contact.
export default defineType({
  name: 'settings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'intro', title: 'Intro', default: true },
    { name: 'availability', title: 'Availability' },
    { name: 'music', title: 'Listening room' },
    { name: 'about', title: 'About' },
    { name: 'contact', title: 'Contact' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Your name', type: 'string', group: 'intro', initialValue: 'Alex Ligal', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Role line', type: 'string', group: 'intro', description: 'Small line above the big statement, e.g. "Independent designer — Identity, Interface, Type"' }),
    defineField({ name: 'statement', title: 'Big statement', type: 'string', group: 'intro', description: 'The huge line on the home page.' }),
    defineField({ name: 'accentWord', title: 'Accent word', type: 'string', group: 'intro', description: 'One word from the statement to set in italic accent colour.' }),
    defineField({ name: 'intro', title: 'Short intro', type: 'text', rows: 3, group: 'intro' }),
    defineField({ name: 'disciplines', title: 'Disciplines (scrolling strip)', type: 'array', of: [{ type: 'string' }], group: 'intro' }),
    defineField({
      name: 'tracks',
      title: 'Vinyl player tracks',
      type: 'array',
      group: 'music',
      description: 'Add direct MP3, OGG, or WAV audio URLs. Playback starts only when a visitor presses play.',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'title', title: 'Track title', type: 'string', validation: (rule) => rule.required() }),
          defineField({ name: 'artist', title: 'Artist', type: 'string' }),
          defineField({
            name: 'audioUrl',
            title: 'Direct audio URL',
            type: 'url',
            description: 'A direct link to an audio file or stream, not a Spotify/YouTube page.',
            validation: (rule) => rule.required().uri({ scheme: ['http', 'https'] }),
          }),
        ],
        preview: { select: { title: 'title', subtitle: 'artist' } },
      }],
    }),
    defineField({
      name: 'availabilityStatus',
      title: 'Availability',
      type: 'string',
      group: 'availability',
      initialValue: 'open',
      description: 'Choose the status shown in the site header and on the contact page.',
      options: {
        layout: 'radio',
        list: [
          { title: 'Open for good ideas · open to work (green)', value: 'open' },
          { title: 'On the final stretch · finishing a project (orange)', value: 'finishing' },
          { title: 'In deep work · on a project (red)', value: 'booked' },
        ],
      },
    }),
    defineField({ name: 'location', title: 'Location', type: 'string', group: 'intro', initialValue: 'Kathmandu, NP' }),
    defineField({ name: 'timezone', title: 'Time zone', type: 'string', group: 'intro', initialValue: 'Asia/Kathmandu', description: 'Used for the live clock.' }),
    defineField({ name: 'portrait', title: 'Portrait', type: 'image', group: 'about', options: { hotspot: true }, fields: [{ name: 'alt', title: 'Alt text', type: 'string' }] }),
    defineField({ name: 'about', title: 'About (short)', type: 'text', rows: 4, group: 'about' }),
    defineField({ name: 'aboutLong', title: 'About (full page)', type: 'array', of: [{ type: 'block' }], group: 'about' }),
    defineField({ name: 'services', title: 'Services', type: 'array', of: [{ type: 'string' }], group: 'about' }),
    defineField({ name: 'clients', title: 'Clients', type: 'array', of: [{ type: 'string' }], group: 'about' }),
    defineField({ name: 'recognition', title: 'Recognition', type: 'array', of: [{ type: 'string' }], group: 'about' }),
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'contact', initialValue: 'alexligal101@gmail.com' }),
    defineField({
      name: 'socials', title: 'Social links', type: 'array', group: 'contact',
      of: [{ type: 'object', fields: [{ name: 'label', type: 'string' }, { name: 'url', type: 'url' }], preview: { select: { title: 'label', subtitle: 'url' } } }],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
