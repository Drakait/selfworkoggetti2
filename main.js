let rubrica = {
  contatti: [
    { nome: 'Nicola', telefono: '3331111111' },
    { nome: 'Lorenzo', telefono: '3332222222' },
    { nome: 'Paola', telefono: '3333333333' },
    { nome: 'Jenny', telefono: '3334444444' }
  ],

  // Mostra tutti i contatti
  mostraTutti: function () {
    console.log(" Tutti i contatti:");
    this.contatti.forEach((contatto, index) => {
      console.log(`${index + 1}.${contatto.nome} - ${contatto.telefono}`);
    });
  },

  // Mostra un contatto
  mostraContatto: function (nome) {
    let trovato = this.contatti.find(c => c.nome.toLowerCase() === nome.toLowerCase());
    if (trovato) {
      console.log(` Contatto trovato: ${trovato.nome} - ${trovato.telefono}`);
    } else {
      console.log(` Contatto "${nome}" non trovato.`);
    }
  },

  // Aggiungi
  aggiungiContatto: function (nome, telefono) {
    this.contatti.push({ nome, telefono });
    console.log(` Contatto "${nome}" aggiunto con successo.`);
  },

  // Elimina
  eliminaContatto: function (nome) {
    let indice = this.contatti.findIndex(c => c.nome.toLowerCase() === nome.toLowerCase());
    if (indice !== -1) {
      this.contatti.splice(indice, 1);
      console.log(` Contatto "${nome}" eliminato.`);
    } else {
      console.log(` Contatto "${nome}" non trovato.`);
    }
  },

  // Modifica
  modificaContatto: function (nome, nuovoNome, nuovoTelefono) {
    let contatto = this.contatti.find(c => c.nome.toLowerCase() === nome.toLowerCase());
    if (contatto) {
      contatto.nome = nuovoNome || contatto.nome;
      contatto.telefono = nuovoTelefono || contatto.telefono;
      console.log(` Contatto "${nome}" aggiornato a "${contatto.nome}" - ${contatto.telefono}`);
    } else {
      console.log(` Contatto "${nome}" non trovato.`);
    }
  }
};

// Prova

// Mostra tutti
rubrica.mostraTutti();

// Mostra un contatto
rubrica.mostraContatto('Paola');
rubrica.mostraContatto('Ottavio');

// Aggiungi un nuovo contatto
rubrica.aggiungiContatto('Simone', '3335555555');
rubrica.aggiungiContatto('Osvaldo', '3331122334');

// Elimina un contatto
rubrica.eliminaContatto('Jenny');
rubrica.eliminaContatto('Asdrubale');

// Modifica un contatto
rubrica.modificaContatto('Nicola', 'Nicolas el sombrero', '3333144458');
rubrica.modificaContatto('Paola', '', '3334477888');
rubrica.modificaContatto('Lorenzo', 'Laurence', '');

//Mostra nuovamente tutti i contatti con modifiche aggiunte ed eliminati
rubrica.mostraTutti();