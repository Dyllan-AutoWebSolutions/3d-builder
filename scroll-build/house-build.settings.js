/* Everything that changes per client lives here. */
ScrollBuild.create('#house-build', {
  path: 'scroll-build/frames',                          // folder with desktop/ and mobile/ image sets
  frames: 136,                                          // images per set
  firstImage: 'scroll-build/stills/first.jpg',          // shows while the images load
  finishedImage: 'scroll-build/stills/finished.jpg',    // shown instead of the build when reduced motion is on
  alt: 'A luxury home in the Cape Winelands being built, from open land to finished house',
  scrollScreens: 5,                                     // how many screens of scrolling the build takes
  phone: { scrollScreens: 5, pause: 0 },                 // phones: no pause between stages, it felt stuck under a thumb (desktop pause is .24)
  focus: { x: 0.62, y: 0.7 },                           // which part stays in view when the picture is cropped
  colors: { panel: '#1a222b', text: '#ffffff', muted: '#b4bec8', accent: '#6fd0d8', 'button-text': '#10202a' },
  button: { label: 'Get a quote', href: '#quote' },
  stages: [                                             // frame = where the build pauses, length = share of the scroll
    { frame: 0,   label: 'Plot',       title: 'It starts with the land',       text: 'We walk the site with you and plan around the sun, the slope and the view.' },
    { frame: 29,  label: 'Foundation', title: 'Foundations, poured once',      text: 'The ground is cleared and levelled, the pool is dug and the slab goes down.', length: 1 },
    { frame: 60,  label: 'Walls',      title: 'The rooms take shape',          text: 'Brickwork goes up and you can stand in your kitchen for the first time.', length: 1.1 },
    { frame: 90,  label: 'Roof',       title: 'Closed in against the weather', text: 'Trusses, sheeting and plaster. From here the work moves indoors.', length: 1 },
    { frame: 135, label: 'Finished',   title: 'From shell to home',            text: 'Paint, glass, decking and garden. We hand over the keys once the snag list is clear.', length: 1.6 },
  ],
})
