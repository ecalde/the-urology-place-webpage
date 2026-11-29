import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'privacyPolicy',
  title: 'Privacy Policy (HIPAA page)',
  type: 'document',
  fields: [
    defineField({
      name: 'internalTitle',
      title: 'Internal title',
      type: 'string',
      description: 'Label in the desk only (e.g. “Main privacy policy”).',
      initialValue: 'Privacy Policy page',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'policyEffectiveDate',
      title: 'Privacy policy effective date',
      type: 'date',
      description:
        'Legal effective date of this privacy policy. Set manually; it does not change when the document is edited. Leave empty until confirmed.',
      options: {
        dateFormat: 'D MMMM YYYY',
      },
    }),
    defineField({
      name: 'leadImage',
      title: 'HIPAA consent form image',
      type: 'image',
      description:
        'Consent / communication form shown below the last-updated banner. Replace this image in Studio when ready; do not delete the asset from code.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describe the image for accessibility.',
        }),
      ],
    }),
    defineField({
      name: 'leadImageCaption',
      title: 'HIPAA consent form image caption',
      type: 'string',
      description:
        'Caption shown under the HIPAA consent form image (for example, whether the form is a sample or the clinic’s form).',
    }),
    defineField({
      name: 'effectiveDate',
      title: 'Legacy caption field (deprecated)',
      type: 'array',
      description:
        'Deprecated. Previously misused to store the image caption as Portable Text. After migration, caption lives in “HIPAA consent form image caption”; this field can be cleared and ignored.',
      readOnly: true,
      hidden: ({document}) => {
        const blocks = document?.effectiveDate
        return !Array.isArray(blocks) || blocks.length === 0
      },
      of: [defineArrayMember({type: 'block'})],
    }),
    defineField({
      name: 'body',
      title: 'Policy sections',
      type: 'array',
      description:
        'Headings, paragraphs, bullet lists, and inline images for the rest of the policy. Do not hardcode “Last Updated” calendar dates here — the page renders those from the document’s last published update.',
      of: [
        defineArrayMember({type: 'block'}),
        defineArrayMember({
          type: 'image',
          title: 'Image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'internalTitle',
      media: 'leadImage',
      effective: 'policyEffectiveDate',
    },
    prepare({title, media, effective}) {
      return {
        title: title || 'Privacy Policy',
        subtitle: effective
          ? `Effective ${effective}`
          : 'Effective date not set',
        media,
      }
    },
  },
})
