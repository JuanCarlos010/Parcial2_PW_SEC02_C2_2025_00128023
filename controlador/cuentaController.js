class userData {
  constructor(id, isActive, picture, balance, client, gender) {
    this.id = id;
    this.isActive = isActive;
    this.picture = picture;
    this.balance = balance;
    this.client = client;
    this.gender = gender;
  }
}

var user1 = new userData(
  1,
  true,
  "https://i.pinimg.com/736x/d9/d8/8e/d9d88e3d1f74e2b8ced3df051cecb81d.jpg",
  1250.75,
  "Maria Gonzalez",
  "femenino"
);
var user2 = new userData(
  2,
  true,
  "https://i.pinimg.com/736x/d9/d8/8e/d9d88e3d1f74e2b8ced3df051cecb81d.jpg",
  850.5,
  "Carlos Rodriguez",
  "masculino"
);
var user3 = new userData(
  3,
  false,
  "https://i.pinimg.com/736x/d9/d8/8e/d9d88e3d1f74e2b8ced3df051cecb81d.jpg",
  2100.25,
  "Ana Martinez",
  "femenino"
);
var user4 = new userData(
  4,
  true,
  "https://i.pinimg.com/736x/d9/d8/8e/d9d88e3d1f74e2b8ced3df051cecb81d.jpg",
  175,
  "Luis Hernandez",
  "masculino"
);
var user5 = new userData(
  5,
  true,
  "https://i.pinimg.com/736x/d9/d8/8e/d9d88e3d1f74e2b8ced3df051cecb81d.jpg",
  3200.8,
  "Sofia Ramirez",
  "femenino"
);
var user6 = new userData(
  6,
  true,
  "https://i.pinimg.com/736x/d9/d8/8e/d9d88e3d1f74e2b8ced3df051cecb81d.jpg",
  95.3,
  "Jorge Lopez",
  "masculino"
);
var user7 = new userData(
  7,
  false,
  "https://i.pinimg.com/736x/d9/d8/8e/d9d88e3d1f74e2b8ced3df051cecb81d.jpg",
  450.6,
  "Elena Torres",
  "femenino"
);

const users = [user1, user2, user3, user4, user5, user6, user7];

const getAllCuentas = (req, res) => {
  try {
    const resultado = {
      count: users.length,
      data: users,
    };
    res.json(resultado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getById = (req, res) => {
  try {
    const id = req.params.id;
    const cuenta = users;
    for (let i = 0; i < cuenta.length; i++) {
      if (cuenta[i].id == id) {
        return res.json({
          finded: true,
          account: cuenta[i],
        });
      }
    }
    return res.json({
      finded: false,
      account: null,
    });
  } catch (error) {
    res.status(500).json({
      finded: false,
      error: error.message,
    });
  }
};

const getByQuery = (req, res) => {
  try {
    const query = req.query;
    const item = users;
    const group = [];
    for (let i = 0; i < item.length; i++) {
      let match = false;

      //busca por id
      if (query.id && item[i].id == query.id) {
        match = true;
      }

      //busqueda por el cliente
      if (
        query.client &&
        item[i].client.toLowerCase().includes(query.client.toLowerCase())
      ) {
        match = true;
      }

      //busqueda por el genero
      if (
        query.gender &&
        item[i].gender.toLowerCase().includes(query.gender.toLowerCase())
      ) {
        match = true;
      }

      if (match) {
        group.push(item[i]);
      }
    }

    if (group.length === 0) {
      res.json({
        finded: false,
        account: null,
      });
    } else if (group.length === 1) {
      res.json({
        finded: true,
        account: group[0],
      });
    } else {
      res.json({
        finded: true,
        data: group,
      });
    }
  } catch (error) {
    res.status(500).json({
      finded: false,
      error: error.message,
    });
  }
};

const getByBalance = (req, res) => {
  try {
    let totalBalance = 0;
    let active = false; //estamos buscando a los que estan activos

    for (let i = 0; i < users.length; i++) {
            if (users[i].isActive) {
                totalBalance += users[i].balance;
                active = true;
            }
        }
        
        res.json({
            status: active,
            accountBalance: totalBalance
        });
  } catch (error) {
    res.status(500).json({
      finded: false,
      error: error.message,
    });
  }
};

module.exports = { getAllCuentas, getById, getByQuery, getByBalance };
