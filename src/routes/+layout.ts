// ogygia: pages ship as server HTML. Only components imported `with { wake: ... }`
// load JavaScript in the browser; the page/layout <script> never runs there.
export const csr = false;
