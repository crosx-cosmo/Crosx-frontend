/** Shared click/sub vocabulary; publishers never supply the generated click ID. */
export const CROSX_PARAMETERS = [
  { name: "c", macro: "{c}", label: "CrosX Click ID" },
  { name: "x", macro: "{x}", label: "Sub ID" },
  ...Array.from({ length: 10 }, (_, i) => ({
    name: `x${i + 1}`, macro: `{x${i + 1}}`, label: `Sub${i + 1}`,
  })),
];

export const PUBLISHER_SUB_PARAMETERS = CROSX_PARAMETERS.filter(({ name }) => name !== "c");

/** Only the publisher-owned values go to the link endpoint; no remapping or c override. */
export function publisherSubQuery(values: Record<string, string>) {
  return Object.fromEntries(PUBLISHER_SUB_PARAMETERS.map(({ name }) => [name, values[name] ?? ""]));
}