/**

Sides:
 0
1234
 5

White (U)
Orange (L)
Green (F)
Red (R)
Blue (B)
Yellow (D)

Stickers:
UBL, UB, UBR, UL, U, UR, UFL, UF, UFR, LUB, LU, LUF, etc.
 0    1   2   3   4   5   6    7   8    9   10  11
*/

class Cube {
  colorNames = ["White", "Orange", "Green", "Red", "Blue", "Yellow"];
  colorLetters = ["W", "O", "G", "R", "B", "Y"];
  faceLetters = ["U", "L", "F", "R", "B", "D"];

  constructor(obj = {}) {
    if (obj.size) {
      this.size = obj.size;
    }
    else {
      this.size = 3;
    }
    this.sizeSq = this.size * this.size;

    // `faces` contains color data
    if (obj.faces) {
      this.faces = obj.faces;

      // Cannot init stickers from color data
      if (!obj.stickers) {
        throw new Error("Cannot initialize stickers id data from face colors");
      }
    }
    else {
      this.faces = [];
      for (let side = 0; side < 6; side++) {
        let face = (new Array(this.sizeSq)).fill(side);
        this.faces.push(face);
      }
    }

    // `stickers` contains specific sticker id data
    if (obj.stickers) {
      this.stickers = obj.stickers;

      // Init `faces` if not given
      if (!obj.faces) {
        this.faces = [];
        for (let side = 0; side < 6; side++) {
          let face = [];
          for (let i = 0; i < this.sideSq; i++) {
            // determine what color the sticker is based on its id
            face.push(Math.floor(this.stickers[side][i] / this.sideSq));
          }
          this.faces.push(face);
        }
      }
    }
    else {
      this.stickers = [];
      let id = 0;
      for (let side = 0; side < 6; side++) {
        let face = [];
        for (let i = 0; i < this.sizeSq; i++) {
          face.push(id);
          id++;
        }
        this.stickers.push(face);
      }
    }
  }

  print() {
    let str = ""
    // Top face
    for (let i = 0; i < this.sizeSq; i += this.size) {
      // padding
      str += " ";

      str += " ".repeat(this.size);
      for (let j = 0; j < this.size; j++) {
        str += this.colorLetters[this.faces[0][i + j]];
      }
      str += "\n"
    }

    // padding
    str += "\n";

    // Equator faces
    for (let row = 0; row < this.size; row++) {
      for (let faceI = 1; faceI < 5; faceI++) {
        for (let i = 0; i < this.size; i++) {
          str += this.colorLetters[this.faces[faceI][row * this.size + i]];
        }

        // padding
        str += " ";
      }
      str += "\n";
    }

    // padding
    str += "\n";

    // Bottom face
    for (let i = 0; i < this.size * this.size; i += this.size) {
      // padding
      str += " ";
      
      str += " ".repeat(this.size);
      for (let j = 0; j < this.size; j++) {
        str += this.colorLetters[this.faces[5][i + j]];
      }
      str += "\n"
    }

    console.log(str);
  }
}