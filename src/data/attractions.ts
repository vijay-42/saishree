/**
 * Sacred sites and attractions in Shirdi.
 *
 * `distanceFromHotel` is intentionally null. TODO(hotel): measure actual
 * walking/driving distances from the hotel entrance (e.g. with Google Maps)
 * and fill them in. Null distances are simply not displayed.
 */
export type Attraction = {
  name: string;
  summary: string;
  distanceFromHotel: string | null;
};

export const attractions: Attraction[] = [
  {
    name: "Samadhi Mandir",
    summary:
      "The main shrine of the Shri Saibaba Sansthan temple complex, housing Sai Baba's Samadhi, where devotees attend darshan and the daily aartis.",
    distanceFromHotel: null,
  },
  {
    name: "Dwarkamai",
    summary:
      "The old mosque where Sai Baba lived for much of his life in Shirdi. The dhuni (sacred fire) he kept is maintained here.",
    distanceFromHotel: null,
  },
  {
    name: "Chavadi",
    summary:
      "Where Sai Baba slept on alternate nights in his later years. The Thursday palkhi procession passes here.",
    distanceFromHotel: null,
  },
  {
    name: "Gurusthan",
    summary:
      "The neem tree where Sai Baba was first seen as a young ascetic when he arrived in Shirdi.",
    distanceFromHotel: null,
  },
  {
    name: "Lendi Baug",
    summary: "A garden Sai Baba walked to and tended regularly, now maintained as part of the Sansthan's sacred sites.",
    distanceFromHotel: null,
  },
  {
    name: "Khandoba Mandir",
    summary:
      "The temple where, by tradition, the priest Mhalsapati welcomed the young fakir with the words \"Ya Sai\" — giving him the name Sai.",
    distanceFromHotel: null,
  },
];
