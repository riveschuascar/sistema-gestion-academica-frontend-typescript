export class LocalStorage<T> {
  constructor(private key: string) { }

  findOneBy(filter: Partial<T>): T | undefined {
    return this.findAll().find(item =>
      this.matchesFilter(item, filter)
    );
  }

  findAll(): T[] {
    try {
      const data = localStorage.getItem(this.key);
      return data ? (JSON.parse(data) as T[]) : [];
    } catch {
      console.warn(`[LocalStorage] Error al leer la key "${this.key}" del archivo JSON`);
      return [];
    }
  }

  saveMany(items: T[]): void {
    try {
      localStorage.setItem(this.key, JSON.stringify(items));
    } catch (e) {
      console.error(`[LocalStorage] Error al guardar la key "${this.key}"`, e);
    }
  }

  delete(filter: Partial<T>): boolean {
    const all = this.findAll();
    const filtered = all.filter(item => !this.matchesFilter(item, filter));

    if (filtered.length === all.length) return false;

    this.saveMany(filtered);
    return true;
  }

  private matchesFilter(item: T, filter: Partial<T>): boolean {
    return Object.entries(filter).every(([key, value]) => {
      if (value === undefined) return true;
      return item[key as keyof T] === value;
    });
  }
}