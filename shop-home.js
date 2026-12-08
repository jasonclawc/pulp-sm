// A server redirect would also catch the existing Mail Club and archive anchors,
// since browsers don't send URL fragments to the server.
if (window.location.pathname === '/' && !window.location.hash) {
  window.location.replace('https://shop.pulp-sm.com/products/going-nowhere-fast-hoodie');
}
