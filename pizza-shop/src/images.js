// Site photos, all free to use from Unsplash (https://unsplash.com/license).
// `photo(id, w, h)` asks Unsplash for a cropped, compressed version at that size.
export const photo = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

export const IMAGES = {
  heroPizza: photo('1628840042765-356cda07504e', 1000, 1000), // top-down pepperoni, shown as a circle
  closeUp: photo('1534308983496-4fabb1a015ee', 1800, 1000), // pepperoni close-up for backgrounds
  oven: photo('1622880833523-7cf1c0bd4296', 600, 400),
  delivery: photo('1617347454431-f49d7ff5c3b1', 600, 400),
  fresh: photo('1632657605989-d0857e74a74f', 600, 400),
  thankYou: photo('1546993641-097e8366bba0', 480, 320),
}
