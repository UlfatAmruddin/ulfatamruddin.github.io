export const reveal = ({ y = 40, stiffness = 90, damping = 16, delay = 0 } = {}) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { type: 'spring', stiffness, damping, delay },
})
