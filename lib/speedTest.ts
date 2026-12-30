/**
 * How long the main content of our own pages takes to show on a phone ("Largest Contentful Paint").
 * Every figure is read from a report on pagespeed.web.dev, Google's public test: a mid-range phone on slow 4G.
 * One test is one moment, so the chart always shows its date. To update it, test every page again on the same
 * day and change the figures and the date together.
 */
export const TESTED_ON = "30 December 2026";

/** Google calls a page good up to this many seconds: https://web.dev/articles/lcp */
export const GOOD_UP_TO = 2.5;

export const testedPages = [
  { name: "Home", seconds: 1.3 },
  { name: "Pricing", seconds: 1.1 },
  { name: "Solutions", seconds: 1.1 },
  { name: "Contact", seconds: 1.1 },
];
