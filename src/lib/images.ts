/** The two sizes `npm run images` makes of each project image: 800px and up to 1840px wide. */
export function imageSrcSet(src: string) {
  return `${src.replace('.webp', '-800.webp')} 800w, ${src} 1840w`
}
