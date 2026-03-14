function printPattern() {
    const rows = 5; 
    for (let i = rows; i >= 1; i--) {
        let patternRow = "";
        
       
        if (i === 5) {
            patternRow = "1 4 6 4 1";
        } else if (i === 4) {
            patternRow = "1 3 3 1";
        } else if (i === 3) {
            patternRow = "1 2 1";
        } else if (i === 2) {
            patternRow = "1 1";
        } else if (i === 1) {
            patternRow = "1";
        }
        
        console.log(patternRow);
    }
}

printPattern();
