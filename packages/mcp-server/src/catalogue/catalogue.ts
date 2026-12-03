export interface Catalogue {
  designSystemVersion: string;
  components: Component[];
}

export interface Component {
  name: string;
  tag: string;
  summary: string | null;
  usage: string | null;
  accessibility: string | null;
  deprecation: string | null;
  properties: Property[];
  events: Event[];
  slots: Slot[];
  methods: Method[];
  dependencies: string[];
  dependents: string[];
  links: {
    documentation: string | null;
    source: string;
  };
}

export interface Property {
  name: string;
  attribute: string | null;
  type: string;
  description: string;
  default: string | null;
  required: boolean;
  deprecation: string | null;
}

export interface Event {
  name: string;
  description: string;
  detail: string;
  deprecation: string | null;
}

export interface Slot {
  name: string;
  description: string;
}

export interface Method {
  name: string;
  description: string;
  signature: string;
  deprecation: string | null;
}
