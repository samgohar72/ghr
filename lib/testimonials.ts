// Add real client testimonials here. The "What Our Clients Say" section on the
// home page appears automatically as soon as this list has at least one entry.
//
// Example entry (replace with a real quote and the client's permission to publish it):
//   {
//     quote: 'Their actual words, exactly as the client said or wrote them.',
//     name: 'Client Name',
//     detail: 'Role or town (optional)',
//   },

export type Testimonial = {
  quote: string
  name: string
  detail?: string
}

export const testimonials: Testimonial[] = []
