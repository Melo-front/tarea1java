

let edad1 = 20;
let tieneID = true;

if (edad1 >= 18 && tieneID) {
  console.log("AND: Puede entrar");
}

let tienePermiso = true;

if (edad1 >= 18 || tienePermiso) {
  console.log("OR: Puede entrar con permiso");
}

if (0) {
  console.log("OR: Puede entrar con permiso");
}

let tieneID2 = false;

if (!tieneID2) {
  console.log("NOT: No tiene identificación");
}


