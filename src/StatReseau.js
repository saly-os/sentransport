function StatReseau({ lignes }) {
  const totalLignes = lignes.length;
  const totalArrets = lignes.reduce((somme, ligne) => somme + ligne.arrets, 0);
  const ligneMaxArrets = lignes.reduce((max, ligne) =>
    ligne.arrets > max.arrets ? ligne : max
  );

  return (
    <div>
      <h2>Statistiques du reseau</h2>
      <p>Total des lignes : {totalLignes}</p>
      <p>Total des arrets : {totalArrets}</p>
      <p>
        Ligne avec le plus d'arrets : {ligneMaxArrets.numero} ({ligneMaxArrets.arrets} arrets)
      </p>
    </div>
  );
}

export default StatReseau;

