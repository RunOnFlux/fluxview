import {
  site_palworld,
  site_minecraft,
  site_projectzomboid,
  site_enshrouded,
  site_rust,
  site_windrose,
  site_wordpress,
  site_openclaw,
  site_n8n,
  site_hermes,
  site_fivem,
  site_valheim,
  site_terraria,
  site_dragonwilds,
  site_vrising,
  site_satisfactory,
  site_7daystodie,
  site_ark,
  site_hytale,
  site_armareforger,
  site_garrysmod,
  site_factorio,
  site_unturned,
  site_dontstarvetogether,
  site_corekeeper,
  site_tmodloader,
  site_theisle,
  site_eurotrucksimulator2,
  site_teamfortress2,
  site_arksurvivalevolved,
  site_vintagestory,
  site_beammp,
  site_soulmask,
  site_conanexiles,
  site_sonsoftheforest,
  site_counterstrike2,
  site_abioticfactor,
  site_scum,
  site_theforest,
  site_icarus,
  site_killingfloor2,
  site_foundry,
  site_barotrauma,
  site_uptimekuma,
  site_teamspeak,
  site_ghost,
  site_paperclip,
  site_anythingllm,
  site_orbit,
} from "../assets";

// One entry per dedicated hosting website.
//
// The game sites all live in the games hub on the main domain
// (https://runonflux.com/games/<slug>); the old <id>.runonflux.com hostnames 301 there. The
// slug is the hub's, not this file's id: Project Zomboid is /games/zomboid. The non-game sites
// (WordPress, Hermes, n8n, OpenClaw) moved the same way on 2026-09-17, to the apps hub
// (https://runonflux.com/apps/<slug>); their old subdomains 301 there. The hub deploys with the
// same app name prefixes the standalone sites used, so the prefixes below did not change.
//
// `prefixes` are the app name prefixes a site writes when it deploys. Every
// site builds the name as `${prefix}${Date.now()}`, so an app belongs to a site
// when its name is one of these prefixes followed by a timestamp.
//
// These prefixes CANNOT be inferred from the deployed names, so they have to be
// maintained here by hand, from each site's DeploymentDialog.jsx:
//   - some sites pick the prefix from the plan (Minecraft java/bedrock,
//     Rust vanilla/oxide, OpenClaw free/pro)
//   - others derive it from the marketplace app name, lowercased and stripped
//     of punctuation (n8n -> N8NStarter/N8NStandard/N8NPro, Hermes ->
//     HermesAgent/HermesAgentPro)
// A new site, or a new plan on an existing site, means a new entry here.
//
// ORBIT IS THE EXCEPTION. It deploys a customer's own repository under a name the customer
// chooses, so no prefix tells its apps apart; what does is the description it registers every
// app with, "Orbit deployment — <name>". `description` is that text, matched before any prefix:
// an Orbit app the customer named like a game deploy (palworld1790...) is still an Orbit app.
//
// Matching is case sensitive on purpose. The sites always lowercase the prefix,
// while the same app deployed straight from the Flux marketplace keeps its
// original casing (MinecraftServer1780... vs minecraftserver1780...), so
// lowercase is what tells "deployed through the dedicated website" apart.
export const dedicatedSites = [
  { id: "palworld", name: "Palworld", url: "https://runonflux.com/games/palworld", banner: site_palworld, prefixes: ["palworld"] },
  {
    id: "minecraft",
    name: "Minecraft",
    url: "https://runonflux.com/games/minecraft",
    banner: site_minecraft,
    prefixes: ["minecraftj", "minecraftb", "minecraftserver", "minecraftbedrockserver"],
  },
  { id: "wordpress", name: "WordPress", url: "https://runonflux.com/apps/wordpress", banner: site_wordpress, prefixes: ["wordpress"] },
  { id: "hermes", name: "Hermes", url: "https://runonflux.com/apps/hermes", banner: site_hermes, prefixes: ["hermesagent", "hermesagentpro"] },
  { id: "n8n", name: "n8n", url: "https://runonflux.com/apps/n8n", banner: site_n8n, prefixes: ["n8nstarter", "n8nstandard", "n8npro"] },
  { id: "projectzomboid", name: "Project Zomboid", url: "https://runonflux.com/games/zomboid", banner: site_projectzomboid, prefixes: ["projectzomboid"] },
  { id: "windrose", name: "Windrose", url: "https://runonflux.com/games/windrose", banner: site_windrose, prefixes: ["windrose"] },
  { id: "enshrouded", name: "Enshrouded", url: "https://runonflux.com/games/enshrouded", banner: site_enshrouded, prefixes: ["enshrouded"] },
  { id: "rust", name: "Rust", url: "https://runonflux.com/games/rust", banner: site_rust, prefixes: ["rustserver", "rustserveroxide"] },
  { id: "openclaw", name: "OpenClaw", url: "https://runonflux.com/apps/openclaw", banner: site_openclaw, prefixes: ["openclaw", "openclawpro"] },
  { id: "fivem", name: "FiveM", url: "https://runonflux.com/games/fivem", banner: site_fivem, prefixes: ["fivem"] },
  { id: "valheim", name: "Valheim", url: "https://runonflux.com/games/valheim", banner: site_valheim, prefixes: ["valheim"] },
  { id: "terraria", name: "Terraria", url: "https://runonflux.com/games/terraria", banner: site_terraria, prefixes: ["terraria"] },
  // "Dragonwilds", not the game's full "RuneScape: Dragonwilds", because that name wraps to two
  // lines on a 280px card. The prefix is the marketplace app name ("DragonWilds") lowercased,
  // which is also what the banner art says.
  { id: "dragonwilds", name: "Dragonwilds", url: "https://runonflux.com/games/dragonwilds", banner: site_dragonwilds, prefixes: ["dragonwilds"] },
  // The prefix is the marketplace app name ("VRising") lowercased, as the hub's deploy dialog
  // builds it; the test deploys are named vrising1790277053099 and the like.
  { id: "vrising", name: "V Rising", url: "https://runonflux.com/games/vrising", banner: site_vrising, prefixes: ["vrising"] },
  // The prefix is the marketplace app name ("Satisfactory") lowercased, as the hub's deploy
  // dialog builds it; the test deploy is named satisfactory1790517689678.
  { id: "satisfactory", name: "Satisfactory", url: "https://runonflux.com/games/satisfactory", banner: site_satisfactory, prefixes: ["satisfactory"] },
  // The prefix is the marketplace app name ("7DaysToDie") lowercased, as the hub's deploy dialog
  // builds it; the live deploys are named 7daystodie1790705531162 and the like.
  { id: "7daystodie", name: "7 Days to Die", url: "https://runonflux.com/games/7-days-to-die", banner: site_7daystodie, prefixes: ["7daystodie"] },
  // The prefix is the marketplace app name ("ArkSurvivalAscended") lowercased, as the hub's deploy
  // dialog builds it; the live deploys are named arksurvivalascended1791140248911 and the like.
  { id: "ark", name: "ARK: Survival Ascended", url: "https://runonflux.com/games/ark", banner: site_ark, prefixes: ["arksurvivalascended"] },
  // The prefix is the marketplace app name ("Hytale") lowercased, as the hub's deploy dialog
  // builds it; the live deploys are named hytale1791278027708 and the like.
  { id: "hytale", name: "Hytale", url: "https://runonflux.com/games/hytale", banner: site_hytale, prefixes: ["hytale"] },
  // The prefix is the marketplace app name ("ArmaReforger") lowercased, as the hub's deploy
  // dialog builds it.
  { id: "arma-reforger", name: "Arma Reforger", url: "https://runonflux.com/games/arma-reforger", banner: site_armareforger, prefixes: ["armareforger"] },
  // The prefix is the marketplace app name ("GarrysMod") lowercased, as the hub's deploy dialog
  // builds it; the live deploys are named garrysmod1791... and the like.
  { id: "garrys-mod", name: "Garry's Mod", url: "https://runonflux.com/games/garrys-mod", banner: site_garrysmod, prefixes: ["garrysmod"] },
  // The prefix is the marketplace app name ("Factorio") lowercased, as the hub's deploy dialog
  // builds it; the live deploys are named factorio1791... and the like.
  { id: "factorio", name: "Factorio", url: "https://runonflux.com/games/factorio", banner: site_factorio, prefixes: ["factorio"] },
  // The prefix is the marketplace app name ("Unturned") lowercased, as the hub's deploy dialog
  // builds it; the live deploys are named unturned1791... and the like.
  { id: "unturned", name: "Unturned", url: "https://runonflux.com/games/unturned", banner: site_unturned, prefixes: ["unturned"] },
  // The prefix is the marketplace app name ("DontStarveTogether") lowercased, as the hub's deploy
  // dialog builds it; the section went live in games-website v1.1.100 (12 October 2026).
  {
    id: "dont-starve-together",
    name: "Don't Starve Together",
    url: "https://runonflux.com/games/dont-starve-together",
    banner: site_dontstarvetogether,
    prefixes: ["dontstarvetogether"],
  },
  // The prefix is the marketplace app name ("CoreKeeper") lowercased, as the hub's deploy dialog
  // builds it; the section went live in games-website v1.1.106 (14 October 2026).
  { id: "core-keeper", name: "Core Keeper", url: "https://runonflux.com/games/core-keeper", banner: site_corekeeper, prefixes: ["corekeeper"] },
  // The prefix is the marketplace app name ("tModLoader") lowercased, as the hub's deploy dialog
  // builds it; the section went live in games-website v1.2.0 (15 October 2026).
  { id: "tmodloader", name: "tModLoader", url: "https://runonflux.com/games/tmodloader", banner: site_tmodloader, prefixes: ["tmodloader"] },
  // The prefix is the marketplace app name ("TheIsle") lowercased, as the hub's deploy dialog
  // builds it; the section went live in games-website v1.3.0 (16 October 2026).
  { id: "the-isle", name: "The Isle", url: "https://runonflux.com/games/the-isle", banner: site_theisle, prefixes: ["theisle"] },
  // One section for two marketplace apps on one image: the prefixes are both app names
  // ("EuroTruckSimulator2", "AmericanTruckSimulator") lowercased, as the hub's deploy dialog builds
  // them; the section went live in games-website v1.4.0 (17 October 2026).
  {
    id: "euro-truck-simulator-2",
    name: "Euro Truck Simulator 2",
    url: "https://runonflux.com/games/euro-truck-simulator-2",
    banner: site_eurotrucksimulator2,
    prefixes: ["eurotrucksimulator2", "americantrucksimulator"],
  },
  // The prefix is the marketplace app name ("TeamFortress2") lowercased, as the hub's deploy dialog
  // builds it; the section went live in games-website v1.5.0 (18 October 2026).
  {
    id: "team-fortress-2",
    name: "Team Fortress 2",
    url: "https://runonflux.com/games/team-fortress-2",
    banner: site_teamfortress2,
    prefixes: ["teamfortress2"],
  },
  // The prefix is the marketplace app name ("ArkSurvivalEvolved") lowercased, as the hub's deploy
  // dialog builds it; the section went live in games-website v1.6.0 (19 October 2026). It and ARK:
  // Survival Ascended's "arksurvivalascended" part after "arksurvival", so neither prefixes the other.
  {
    id: "ark-survival-evolved",
    name: "ARK: Survival Evolved",
    url: "https://runonflux.com/games/ark-survival-evolved",
    banner: site_arksurvivalevolved,
    prefixes: ["arksurvivalevolved"],
  },
  // The prefix is the marketplace app name ("VintageStory") lowercased, as the hub's deploy dialog
  // builds it; the section went live in games-website v1.7.0 (21 October 2026).
  {
    id: "vintage-story",
    name: "Vintage Story",
    url: "https://runonflux.com/games/vintage-story",
    banner: site_vintagestory,
    prefixes: ["vintagestory"],
  },
  // The prefix is the marketplace app name ("BeamMP") lowercased, as the hub's deploy dialog builds
  // it; the section went live in games-website v1.8.0 (22 October 2026).
  {
    id: "beammp",
    name: "BeamMP",
    url: "https://runonflux.com/games/beammp",
    banner: site_beammp,
    prefixes: ["beammp"],
  },
  // The prefix is the marketplace app name ("Soulmask") lowercased, as the hub's deploy dialog
  // builds it; the section went live in games-website v1.9.0 (23 October 2026).
  {
    id: "soulmask",
    name: "Soulmask",
    url: "https://runonflux.com/games/soulmask",
    banner: site_soulmask,
    prefixes: ["soulmask"],
  },
  // The prefix is the marketplace app name ("ConanExiles") lowercased, as the hub's deploy dialog
  // builds it; the section went live on 24 October 2026.
  {
    id: "conan-exiles",
    name: "Conan Exiles",
    url: "https://runonflux.com/games/conan-exiles",
    banner: site_conanexiles,
    prefixes: ["conanexiles"],
  },
  // The prefix is the marketplace app name ("SonsOfTheForest") lowercased, as the hub's deploy dialog
  // builds it; the section went live on 25 October 2026.
  {
    id: "sons-of-the-forest",
    name: "Sons of the Forest",
    url: "https://runonflux.com/games/sons-of-the-forest",
    banner: site_sonsoftheforest,
    prefixes: ["sonsoftheforest"],
  },
  // The prefix is the marketplace app name ("CounterStrike2") lowercased, as the hub's deploy dialog
  // builds it; the section went live on 26 October 2026.
  {
    id: "counter-strike-2",
    name: "Counter-Strike 2",
    url: "https://runonflux.com/games/counter-strike-2",
    banner: site_counterstrike2,
    prefixes: ["counterstrike2"],
  },
  // The prefix is the marketplace app name ("AbioticFactor") lowercased; the section went live on 27 October 2026.
  {
    id: "abiotic-factor",
    name: "Abiotic Factor",
    url: "https://runonflux.com/games/abiotic-factor",
    banner: site_abioticfactor,
    prefixes: ["abioticfactor"],
  },
  // The prefix is the marketplace app name ("Scum") lowercased; the section went live on 31 October 2026.
  {
    id: "scum",
    name: "SCUM",
    url: "https://runonflux.com/games/scum",
    banner: site_scum,
    prefixes: ["scum"],
  },
  // The prefix is the marketplace app name ("TheForest") lowercased; the section went live on 2 November 2026.
  {
    id: "theforest",
    name: "The Forest",
    url: "https://runonflux.com/games/the-forest",
    banner: site_theforest,
    prefixes: ["theforest"],
  },
  // The prefix is the marketplace app name ("Icarus") lowercased; the section went live on 4 November 2026.
  {
    id: "icarus",
    name: "Icarus",
    url: "https://runonflux.com/games/icarus",
    banner: site_icarus,
    prefixes: ["icarus"],
  },
  // The prefix is the marketplace app name ("KillingFloor2") lowercased; the section went live on 7 November 2026.
  {
    id: "killing-floor-2",
    name: "Killing Floor 2",
    url: "https://runonflux.com/games/killing-floor-2",
    banner: site_killingfloor2,
    prefixes: ["killingfloor2"],
  },
  // The prefix is the marketplace app name ("Foundry") lowercased, then a timestamp; the section went live on 3 December 2026.
  {
    id: "foundry",
    name: "FOUNDRY",
    url: "https://runonflux.com/games/foundry",
    banner: site_foundry,
    prefixes: ["foundry"],
  },
  // The prefix is the marketplace app name ("Barotrauma") lowercased, then a timestamp.
  {
    id: "barotrauma",
    name: "Barotrauma",
    url: "https://runonflux.com/games/barotrauma",
    banner: site_barotrauma,
    prefixes: ["barotrauma"],
  },
  // Hosting for Uptime Kuma, a section of the apps hub. Two prefixes: the Kuma app, and the probe apps bought for it.
  { id: "uptime-kuma", name: "Uptime Kuma", url: "https://runonflux.com/apps/uptime-kuma", banner: site_uptimekuma, prefixes: ["uptimekuma", "uptimekumaprobe"] },
  // Hosting for TeamSpeak 6, a section of the apps hub. Marketplace apps are named teamspeak6<timestamp>.
  { id: "teamspeak", name: "TeamSpeak 6", url: "https://runonflux.com/apps/teamspeak", banner: site_teamspeak, prefixes: ["teamspeak6"] },
  // Hosting for Ghost, a section of the apps hub. The prefix is the marketplace app name ("Ghost") lowercased; a name must be the prefix plus a timestamp, so ghostddns and ghostflux do not match.
  { id: "ghost", name: "Ghost", url: "https://runonflux.com/apps/ghost", banner: site_ghost, prefixes: ["ghost"] },
  // Hosting for Paperclip and for AnythingLLM, sections of the apps hub. Same rule as Ghost: the prefix is the marketplace app name lowercased, followed by a timestamp.
  { id: "paperclip", name: "Paperclip", url: "https://runonflux.com/apps/paperclip", banner: site_paperclip, prefixes: ["paperclip"] },
  { id: "anythingllm", name: "AnythingLLM", url: "https://runonflux.com/apps/anythingllm", banner: site_anythingllm, prefixes: ["anythingllm"] },
  // By description, not by name: see ORBIT IS THE EXCEPTION above.
  { id: "orbit", name: "Orbit", url: "https://runonflux.com/apps/orbit", banner: site_orbit, prefixes: [], description: "Orbit deployment" },
];

// `${prefix}${Date.now()}` — Date.now() is 13 digits and stays that way for
// centuries, so anchoring on digits keeps "palworld16slots..." out of the
// "palworld" bucket.
const siteMatchers = dedicatedSites.flatMap((site) => site.prefixes.map((prefix) => ({ id: site.id, pattern: new RegExp(`^${prefix}\\d{13,}$`) })));
const descriptionMatchers = dedicatedSites.filter((site) => site.description).map((site) => ({ id: site.id, text: site.description }));

export function countAppsPerSite(apps) {
  const counts = Object.fromEntries(dedicatedSites.map((site) => [site.id, 0]));

  for (const app of apps || []) {
    const description = typeof app.description === "string" ? app.description : "";
    const match = descriptionMatchers.find((matcher) => description.includes(matcher.text)) || siteMatchers.find((matcher) => matcher.pattern.test(app.name));
    if (match) {
      counts[match.id] += 1;
    }
  }

  return counts;
}
