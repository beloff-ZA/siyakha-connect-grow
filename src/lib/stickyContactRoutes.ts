/** Routes whose public page already renders the mobile contact bar. */
export const hasMobileContactBar = (pathname: string): boolean =>
  pathname === "/" ||
  pathname === "/december-cleanup" ||
  /^\/(services|industries)(\/[^/]+)?\/?$/.test(pathname);