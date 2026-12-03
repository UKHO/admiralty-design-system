#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { generateCatalogue } from "./catalogue/generate.js";
import { searchComponents } from "./catalogue/search.js";
import { frameworkSchema, getExample } from "./catalogue/examples.js";
import jsonDocs from "@ukho/admiralty-core/docs/docs.json" with { type: "json" };
import corePackage from "@ukho/admiralty-core/package.json" with { type: "json" };

const catalogue = generateCatalogue(jsonDocs, corePackage.version);

// Build a server instance and register its tools. serveStdio calls this
// whenever it needs an instance, so every call must return a fresh one.
function createServer() {
  const server = new McpServer({
    name: "admiralty-design-system",
    version: "1.0.0",
  });

  server.registerTool(
    "get_example",
    {
      description: "Get one existing website example for a component and framework. Omit scenario to discover available scenarios. Examples are snippets, not guaranteed complete applications or installation instructions.",
      inputSchema: z.object({
        name: z.string().trim().min(1).describe("Exact component name or HTML tag, for example button or admiralty-button"),
        framework: frameworkSchema.describe("Framework used by the consuming application"),
        scenario: z.string().trim().min(1).optional().describe("Exact scenario returned by this tool, for example primary-button or validation. Omit to list choices."),
      }),
    },
    async ({ name, framework, scenario }) => {
      const result = getExample(catalogue, name, framework, scenario);
      return {
        ...("isError" in result ? { isError: result.isError } : {}),
        content: [{ type: "text", text: JSON.stringify(result) }],
      };
    },
  );

  server.registerTool(
    "search_components",
    {
      description: "Search component names, HTML tags and reviewed summaries and usage guidance by keyword. Returns up to 10 matches; use get_component for details. All query words must match; this is not semantic search.",
      inputSchema: z.object({
        query: z.string().trim().min(1).describe("Keywords or component name, for example button, text input or admiralty-select"),
      }),
    },
    async ({ query }) => ({
      content: [
        {
          type: "text",
          text: JSON.stringify(searchComponents(catalogue, query)),
        },
      ],
    }),
  );

  server.registerTool(
    "get_component",
    {
      description: "Get usage guidance and the public API for a component by its exact name or HTML tag",
      inputSchema: z.object({
        name: z
          .string()
          .trim()
          .min(1)
          .describe("Exact component name or HTML tag, for example button or admiralty-button"),
      }),
    },
    async ({ name }) => {
      const component = catalogue.components.find((comp) => comp.name === name || comp.tag === name);
      if (!component) {
        return {
          content: [
            {
              type: "text",
              text: `Component with name "${name}" not found in the catalogue`,
            },
          ],
          isError: true,
        };
      }
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ designSystemVersion: catalogue.designSystemVersion, ...component }),
          },
        ],
      };
    },
  );

  return server;
}

serveStdio(createServer, {
  onerror: (error) => console.error("Admiralty MCP Server error:", error),
});
console.error("Admiralty MCP Server running on stdio");
