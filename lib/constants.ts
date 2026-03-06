export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Summit Europe",
    image: "/images/event1.png",
    slug: "react-summit-europe",
    location: "Amsterdam, Netherlands",
    date: "June 3-4, 2025",
    time: "09:00 AM - 05:00 PM",
  },
  {
    title: "Web Summit 2025",
    image: "/images/event2.png",
    slug: "web-summit-2025",
    location: "Lisbon, Portugal",
    date: "November 3-5, 2025",
    time: "08:30 AM - 06:00 PM",
  },
  {
    title: "Google I/O Developer Conference",
    image: "/images/event3.png",
    slug: "google-io-2025",
    location: "Mountain View, California",
    date: "May 13-15, 2025",
    time: "10:00 AM - 04:00 PM",
  },
  {
    title: "JavaScript Conf EU",
    image: "/images/event4.png",
    slug: "jsconf-eu-2025",
    location: "Berlin, Germany",
    date: "July 28-29, 2025",
    time: "09:00 AM - 05:00 PM",
  },
  {
    title: "Tech Crunch Disrupt",
    image: "/images/event5.png",
    slug: "techcrunch-disrupt-2025",
    location: "San Francisco, California",
    date: "September 22-24, 2025",
    time: "08:00 AM - 06:00 PM",
  },
  {
    title: "DevOps World Summit",
    image: "/images/event6.png",
    slug: "devops-world-2025",
    location: "Las Vegas, Nevada",
    date: "August 18-19, 2025",
    time: "09:00 AM - 05:30 PM",
  },
];
