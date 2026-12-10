import { services } from "./services";
import { industries } from "./industries";
import { locations } from "./locations";
import { guidesA } from "./guides-a";
import { guidesB } from "./guides-b";

export { services, industries, locations };
export const guides = [...guidesA, ...guidesB];
export const countries = locations.filter((l) => !l.parent);
export const cities = locations.filter((l) => l.parent);
