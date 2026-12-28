import { DurableObject } from "cloudflare:workers";

// Cuidan las 10 000 neuronas gratis que Cloudflare da cada día. Con los límites de tamaño
// de index.js, un mensaje largo gasta unas 40 y una grabación de 30 segundos unas 23.
// Los mensajes y las grabaciones se cuentan por separado.
const MENSAJES_POR_DIA = 240;
const POR_VISITANTE_AL_DIA = 40;
const POR_VISITANTE_AL_MINUTO = 8;

export class Contador extends DurableObject {
  #minuto = 0;
  #recientes = new Map();

  // Cuenta un mensaje. Devuelve null si puede pasar, o el motivo si no.
  async registrar(visitante) {
    const ahora = Date.now();
    const minuto = Math.floor(ahora / 60000);
    if (minuto !== this.#minuto) {
      this.#minuto = minuto;
      this.#recientes.clear();
    }
    const recientes = this.#recientes.get(visitante) ?? 0;
    if (recientes >= POR_VISITANTE_AL_MINUTO) return "rapido";

    // El día es el de UTC, igual que el de Cloudflare. Al cambiar se borra lo anterior.
    const dia = new Date(ahora).toISOString().slice(0, 10);
    let uso = await this.ctx.storage.get("uso");
    if (uso?.dia !== dia) uso = { dia, total: 0, visitantes: {} };
    const propios = uso.visitantes[visitante] ?? 0;
    if (propios >= POR_VISITANTE_AL_DIA) return "limite";
    if (uso.total >= MENSAJES_POR_DIA) return "agotado";

    this.#recientes.set(visitante, recientes + 1);
    uso.total += 1;
    uso.visitantes[visitante] = propios + 1;
    await this.ctx.storage.put("uso", uso);
    return null;
  }
}
