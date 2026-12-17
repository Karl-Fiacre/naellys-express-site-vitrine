// Communes desservies en direct (17/12/2026) : la page affiche d'abord la liste connue à la mise
// en ligne, puis la remplace par celle du back-office (fonction communesDesservies). Sans réseau,
// la liste d'origine reste affichée.
const URL_COMMUNES = 'https://hyaxvynyisgmamfdadur.supabase.co/functions/v1/communesDesservies';

type Commune = { nom: string; tarif: number };

// Noms de l'application → noms affichés sur le site.
const NOMS_SITE: Record<string, string> = { Bassam: 'Grand-Bassam' };

const fcfa = (n: number) => `${n.toLocaleString('fr-FR').replace(/ | /g, ' ')} FCFA`;

async function lire(): Promise<Commune[] | null> {
  try {
    const reponse = await fetch(URL_COMMUNES, { signal: AbortSignal.timeout(8000) });
    if (!reponse.ok) return null;
    const corps = (await reponse.json()) as { communes?: Commune[] };
    if (!Array.isArray(corps.communes) || corps.communes.length === 0) return null;
    return corps.communes
      .map((c) => ({ nom: NOMS_SITE[c.nom] ?? c.nom, tarif: c.tarif }))
      .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  } catch {
    return null;
  }
}

function texte(balise: string, contenu: string, classe?: string): HTMLElement {
  const e = document.createElement(balise);
  e.textContent = contenu;
  if (classe) e.className = classe;
  return e;
}

export async function communesEnDirect(): Promise<void> {
  const tableaux = document.querySelectorAll<HTMLElement>('[data-communes-tableau]');
  const grilles = document.querySelectorAll<HTMLElement>('[data-communes-grille]');
  const nombres = document.querySelectorAll<HTMLElement>('[data-communes-nombre]');
  if (tableaux.length + grilles.length + nombres.length === 0) return;
  const communes = await lire();
  if (!communes) return;

  tableaux.forEach((tbody) => {
    tbody.replaceChildren(
      ...communes.map((c) => {
        const tr = document.createElement('tr');
        tr.append(texte('td', c.nom), texte('td', fcfa(c.tarif), 'montant'));
        return tr;
      }),
    );
  });

  grilles.forEach((grille) => {
    for (const c of communes) {
      const carte = grille.querySelector<HTMLElement>(`[data-commune="${CSS.escape(c.nom)}"]`);
      const prix = carte?.querySelector<HTMLElement>('[data-commune-prix]');
      if (prix) {
        prix.textContent = fcfa(c.tarif);
        continue;
      }
      if (carte) continue;
      // Commune ajoutée au back-office depuis la dernière mise en ligne du site.
      const nouvelle = document.createElement('div');
      nouvelle.className = 'carte zone';
      nouvelle.dataset.commune = c.nom;
      nouvelle.append(texte('h3', c.nom), texte('p', 'Collecte et livraison à moto.'), texte('span', fcfa(c.tarif), 'prix'));
      grille.append(nouvelle);
    }
  });

  nombres.forEach((n) => {
    n.textContent = String(communes.length);
  });
}
