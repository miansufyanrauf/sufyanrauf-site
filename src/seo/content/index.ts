import { services } from "./services";
import { industries } from "./industries";
import { locations } from "./locations";
import { guidesA } from "./guides-a";
import { guidesB } from "./guides-b";
import { guidesC } from "./guides-c";
import { guidesD } from "./guides-d";

export { services, industries, locations };
export const guides = [...guidesA, ...guidesB, ...guidesC, ...guidesD];
export const countries = locations.filter((l) => !l.parent);
export const cities = locations.filter((l) => l.parent);
