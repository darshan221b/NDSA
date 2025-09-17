function loop() {

  for (let i = 0; i < 5; i++) {
    let row = '';
    let toggle = 1
    for (let j = 0; j <= i; j++) {
      row += toggle+ ' '
      if(toggle === 1){
        toggle = 0
      } else {
        toggle = 1
      }
    }
    console.log(row, "\n")
  }
}

loop();
