export async function readTitle(catalog, id) {
  const item = await catalog.get(id);
  return item.title.trim().normalize("NFC");
}

export async function preview(catalog, id) {
  return (await readTitle(catalog, id)).slice(0, 48);
}
