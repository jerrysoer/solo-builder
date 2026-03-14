import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFileSync, readdirSync, statSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = join(__dirname, "..", "skills");

const SKILL_NAMES = [
  "product",
  "design",
  "growth",
  "testing",
  "vibesec",
  "gtm",
  "plan-ceo-review",
  "plan-eng-review",
] as const;

type SkillName = (typeof SKILL_NAMES)[number];

function parseFrontmatter(content: string): {
  name: string;
  description: string;
} {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { name: "", description: "" };
  const yaml = match[1];
  const name = yaml.match(/name:\s*"?([^"\n]+)"?/)?.[1]?.trim() ?? "";
  // Handle both single-line and multi-line descriptions
  const descMatch = yaml.match(/description:\s*"([^"]+)"/);
  const descMultiMatch = yaml.match(
    /description:\s*\|\s*\n([\s\S]*?)(?=\n\w|\n---)/
  );
  let description = "";
  if (descMatch) {
    description = descMatch[1];
  } else if (descMultiMatch) {
    description = descMultiMatch[1]
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .join(" ");
  }
  return { name, description };
}

const server = new McpServer({
  name: "solo-builder",
  version: "1.0.0",
});

server.tool(
  "list_skills",
  "List all available solo-builder personas with descriptions",
  {},
  async () => {
    const skills = SKILL_NAMES.map((dir) => {
      const skillPath = join(SKILLS_DIR, dir, "SKILL.md");
      const content = readFileSync(skillPath, "utf-8");
      const { name, description } = parseFrontmatter(content);
      return `- **${name}**: ${description}`;
    });
    return {
      content: [
        {
          type: "text" as const,
          text: `# Solo Builder Skills\n\n${skills.join("\n")}`,
        },
      ],
    };
  }
);

server.tool(
  "activate_skill",
  "Load a solo-builder persona by name. Returns the full skill prompt.",
  {
    name: z
      .enum(SKILL_NAMES)
      .describe("The persona to activate (e.g. 'product', 'growth')"),
  },
  async ({ name }: { name: SkillName }) => {
    const skillPath = join(SKILLS_DIR, name, "SKILL.md");
    const content = readFileSync(skillPath, "utf-8");
    return { content: [{ type: "text" as const, text: content }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
