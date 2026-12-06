type Itinerary = {
  id: number;
  place: string;
  order_id: number;
  circuit_id: number | null;
  description: string;
  day: number;
}

type Equipment = {
    id: number;
  equipment: string;
  circuit_id: number | null;
}

type Adrenaline = {
  id: number;
  content: string;
  circuit_id: number | null;
}

 type Included = {
  id: number;
  content: string;
  circuit_id: number | null;
}

export type CircuitResultAxios = {
  id:          number;
  title:       string;
  subtitle:    string;
  description: string;
  duration:    number;
  difficulty:  string;
  image:       string;
  price:       number;
  Itineraires: Itinerary[];
  Equipements: Equipment[];
  Adrenalines: Adrenaline[];
  Includeds:   Included[];
};

