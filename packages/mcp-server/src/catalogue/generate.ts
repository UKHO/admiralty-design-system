import type { JsonDocsComponent, JsonDocsEvent, JsonDocsMethod, JsonDocsProp, JsonDocsSlot } from "@ukho/admiralty-core/docs/docs.js";
import type { Catalogue, Component } from "./catalogue.js";
import { guidance } from "./guidance.js";

type ComponentDocs = Pick<JsonDocsComponent, "tag" | "deprecation" | "dependencies" | "dependents"> & {
  props: Pick<JsonDocsProp, "name" | "attr" | "type" | "docs" | "default" | "required" | "deprecation">[];
  events: Pick<JsonDocsEvent, "event" | "docs" | "detail" | "deprecation">[];
  slots: Pick<JsonDocsSlot, "name" | "docs">[];
  methods: Pick<JsonDocsMethod, "name" | "docs" | "signature" | "deprecation">[];
};

export const generateCatalogue = (docs: { components: ComponentDocs[] }, designSystemVersion: string): Catalogue => ({
  designSystemVersion,
  components: docs.components.map(generateComponentDocs),
});

const generateComponentDocs = (comp: ComponentDocs): Component => {
  const name = comp.tag.startsWith("admiralty-") ? comp.tag.slice("admiralty-".length) : comp.tag;
  const componentGuidance = guidance[name];
  const sourceDirectory = name === "hr" ? "horizontal-rule" : name;

  return {
    name,
    tag: comp.tag,
    summary: componentGuidance?.summary ?? null,
    usage: componentGuidance?.usage ?? null,
    accessibility: componentGuidance?.accessibility ?? null,
    deprecation: comp.deprecation ?? null,
    properties: comp.props.map((prop) => ({
      name: prop.name,
      attribute: prop.attr ?? null,
      type: prop.type,
      description: prop.docs,
      default: prop.default ?? null,
      required: prop.required,
      deprecation: prop.deprecation ?? null,
    })),
    events: comp.events.map((event) => ({
      name: event.event,
      description: event.docs,
      detail: event.detail,
      deprecation: event.deprecation ?? null,
    })),
    slots: comp.slots.map((slot) => ({
      name: slot.name,
      description: slot.docs,
    })),
    methods: comp.methods.map((method) => ({
      name: method.name,
      description: method.docs,
      signature: method.signature,
      deprecation: method.deprecation ?? null,
    })),
    dependencies: comp.dependencies,
    dependents: comp.dependents,
    links: {
      documentation: componentGuidance?.documentation ?? null,
      source: `https://github.com/UKHO/admiralty-design-system/tree/main/packages/core/src/components/${sourceDirectory}`,
    },
  };
};
