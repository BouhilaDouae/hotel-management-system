class Reception {

    constructor(

        id,
        nom,
        prenom,
        email,
        password,
        active = true

    ) {

        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.password = password;
        this.active = active;

    }

}

module.exports = Reception;