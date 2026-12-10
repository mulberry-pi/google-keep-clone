// testing connection between js and html
//alert("JS is working");


class Note {
  constructor(id, title, text) {
    this.id = id;
    this.title = title;
    this.text = text;
  }
}

class App {
  constructor() { //FUNCTION THAT GETS CALLED WHEN NEW OBJ CREATED
    this.notes = [];

    this.$activeForm = document.querySelector(".active-form");
    this.$activeForm.style.display = "block"; //opp of active = block
    console.log(this.$activeForm);

    this.addEventListeners();
  }
    //querySelector(): selects first element in doc that matches specified CSS selectore
    // best way to access query // $ - indicates variable name

    addEventListeners() { // any where you click on the body, this function will run
        document.body.addEventListener("click", (event) => { //addEventListener("what youre listening for", function action that must happen)
            this.handleFormClick(event); //separate functions for different events
        })
    }

    handleFormClick(event) {
        console.log(event.target); //access HTML event that we are targeting
    }

  addNote(id, { title, text }) {
    const newNote = new Note(id, title, text);
    this.notes = [...this.notes, newNote];
  }

  editNote(id, { title, text }) {
    this.notes = this.notes.map((note) => {
      if (note.id == id) {
        note.title = title;
        note.text = text;
      }
      return note;
    });
  }

    displayNotes() {
        this.notes.map(note => console.log(`
        ID: ${note.id}
        Title: ${note.title}
        Text: ${note.text}
        `))
    }
  

  deleteNote(id) {
      this.notes = this.notes.filter(note => note.id != id)
  }
}

const app = new App();
