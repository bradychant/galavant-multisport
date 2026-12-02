// Single source of truth for the live Givebutter campaign URL.
// Update here if the campaign slug ever changes.
export const GIVEBUTTER_URL = "https://givebutter.com/support-galavant-ahazrk";

// Programs & organizations Galavant supports. Shown on the Impact page and
// (first two) on the home page — edit here and both update.
export const FEATURED_ORGS = [
  {
    name: "A Walk On Water",
    description:
      "A nonprofit delivering life-changing surf therapy to children with special needs and their families. Since 2012, AWOW has served over 1,000 families through guided surf events that combine ocean therapy with yoga, art, music, and community.",
    href: "https://awalkonwater.org",
    image: "/photos/slideshow/walkonwaterspringlake.JPG",
  },
  {
    name: "The Summit Squad",
    description:
      "A hiking program Timmy started in Westwood, MA. Each June, The Summit Squad brings a group of seniors on a hiking trip in New England.",
    href: null,
    image: null,
  },
  {
    name: "F.O.R.E.S.T. Program",
    description:
      "Run by Vermont Huts & Trails, F.O.R.E.S.T. (Fostering Outdoor Recreation, Education, Sustainability, and Teamwork) provides free backcountry retreats to underserved youth and marginalized communities — including transportation, gear, and meals.",
    href: "https://vermonthuts.org/forest-program/",
    image: null,
  },
] as const;

export const SCHOLARSHIP_SUMMARY =
  "The Timothy J. Chant Memorial Scholarship honors the life and spirit of Tim Chant by recognizing a graduating student from Westwood High School who demonstrates a strong commitment to their education & community.";
