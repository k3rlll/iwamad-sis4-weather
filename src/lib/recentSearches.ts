export function removeRecent(list: string[], city: string): string[] {
  const name = city.toLowerCase();
  return list.filter((item) => item.toLowerCase() !== name);
}

export function addRecent(list: string[], city: string): string[] {
  return [city, ...removeRecent(list, city)].slice(0, 5);
}
