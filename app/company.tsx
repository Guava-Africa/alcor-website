export const services = [
  ["Road freight", "Full and part loads planned around your collection and delivery schedule."],
  ["Intercity linehaul", "Scheduled transport for regular freight between cities and distribution hubs."],
  ["Distribution", "Scheduled multi-drop deliveries to retailers, wholesalers, sites and depots."],
  ["Dedicated contract fleet", "Trucks and drivers assigned to your business on monthly or long-term contracts."],
  ["Farm, mine & site deliveries", "Deliveries to farms, mines, construction sites and rural growth points."],
  ["Project & bulk cargo", "Transport for building materials, agricultural produce, mining inputs and other bulk loads."],
];

export const steps = [
  ["Request a quote", "Tell us what you’re moving, where it needs to go and when."],
  ["Plan & confirm", "We match the right truck and route to your load."],
  ["Collect & move", "We load and secure your cargo, with trip updates along the way."],
  ["Deliver & confirm", "You receive signed proof of delivery."],
];

export const quote = "mailto:info@alcor.africa?subject=Freight%20quote%20request";

export const fleetStandards = [
  "Planned servicing for our branded fleet",
  "Licensed drivers trained in defensive driving",
  "Trip monitoring and regular dispatch updates",
  "Secure cargo handling and documented delivery",
];

export function ContactDetails() {
  return (
    <address>
      <strong>Africapaciti Logistics Corporation</strong>
      <a href="tel:+263773214711">+263 773 214 711</a>
      <span><a href="tel:+263242257156">+263 242 257 156</a> / <a href="tel:+263242257157">157</a></span>
      <a href="mailto:info@alcor.africa">info@alcor.africa</a>
    </address>
  );
}
